/* ==========================================================================
   Jarvis AI - TTS Audio Engine (js/tts-audio-engine.js)
   Tách khỏi js/tts.js (Wave C god-file split): lõi xử lý âm thanh của TTS
   Studio (chia đoạn văn bản thông minh, parse/dựng WAV, ghép PCM, encode MP3
   qua lamejs nạp theo nhu cầu, gọi Gemini Interactions TTS kèm xoay key, và
   format dung lượng/thời lượng). Classic IIFE expose
   window.JarvisTTSAudioEngine + giữ nguyên window.requestGeminiAudioWithFailover
   (message-tts.js gọi qua window nên không đổi). js/tts.js nhận lại các hàm
   qua destructuring nên hành vi và export không đổi. Không đụng UI studio,
   thư viện TTS trong IndexedDB, visualizer hay state phát lại (vẫn ở js/tts.js).
   ========================================================================== */

(function () {
  'use strict';

  // Tự túc khai báo helper (giống js/tts.js): file này có thể chạy trước khi
  // app.js gán window.$.
  const $ = id => document.getElementById(id);
  const ls = window.ls || localStorage;

  function splitTextIntoSmartChunks(text, maxChars = 850) {
    if (!text || text.length <= maxChars) return [text || ''];
    const chunks = [];
    const sentences = text.match(/[^.!?\n]+[.!?\n]+|[^.!?\n]+$/g) || [text];
    let cur = '';
    for (const s of sentences) {
      if ((cur + s).length > maxChars && cur.trim()) {
        chunks.push(cur.trim());
        cur = s;
      } else {
        cur += s;
      }
    }
    if (cur.trim()) chunks.push(cur.trim());
    return chunks;
  }

  function parseWav(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let sampleRate = 24000;
    let channels = 1;
    let pcmOffset = 44;
    let pcmSize = bytes.length - 44;

    let offset = 12;
    while (offset < bytes.length - 8) {
      const chunkId = String.fromCharCode(
        view.getUint8(offset),
        view.getUint8(offset + 1),
        view.getUint8(offset + 2),
        view.getUint8(offset + 3)
      );
      const chunkSize = view.getUint32(offset + 4, true);
      if (chunkId === 'fmt ') {
        channels = view.getUint16(offset + 10, true);
        sampleRate = view.getUint32(offset + 12, true);
      } else if (chunkId === 'data') {
        pcmOffset = offset + 8;
        pcmSize = chunkSize;
        break;
      }
      offset += 8 + chunkSize;
    }

    // Chỉ lấy đúng vùng dữ liệu âm thanh, không đọc vào trailing metadata hay padding bytes ở cuối WAV
    const actualEnd = Math.min(bytes.length, pcmOffset + pcmSize);
    let pcmBytes = bytes.slice(pcmOffset, actualEnd);

    // Đảm bảo số lượng byte chẵn cho 16-bit PCM (2 bytes / sample)
    if (pcmBytes.length % 2 !== 0) {
      pcmBytes = pcmBytes.subarray(0, pcmBytes.length - 1);
    }

    // Xử lý khử tiếng "xẹt" / crackle / pop ở đầu và cuối mỗi đoạn âm thanh:
    const samples = new Int16Array(pcmBytes.buffer, pcmBytes.byteOffset, pcmBytes.byteLength / 2);

    // 1. Micro fade-out (~20ms ở 24kHz = 480 mẫu) đưa biên độ về 0 êm dịu, triệt tiêu tiếng xẹt khi kết thúc
    const fadeOutCount = Math.min(480, samples.length);
    const startFade = samples.length - fadeOutCount;
    for (let i = 0; i < fadeOutCount; i++) {
      const factor = Math.cos((i / fadeOutCount) * (Math.PI / 2));
      samples[startFade + i] = Math.round(samples[startFade + i] * factor);
    }

    // 2. Micro fade-in (~5ms = 120 mẫu) tránh tiếng bật khi bắt đầu phát
    const fadeInCount = Math.min(120, samples.length);
    for (let i = 0; i < fadeInCount; i++) {
      const factor = Math.sin((i / fadeInCount) * (Math.PI / 2));
      samples[i] = Math.round(samples[i] * factor);
    }

    return {
      sampleRate,
      channels,
      pcmData: new Uint8Array(samples.buffer, samples.byteOffset, samples.byteLength),
    };
  }

  function createWavBlob(pcmBytes, sampleRate = 24000) {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const buffer = new ArrayBuffer(44 + pcmBytes.length);
    const view = new DataView(buffer);

    function writeString(off, str) {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    }

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + pcmBytes.length, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM format
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(36, 'data');
    view.setUint32(40, pcmBytes.length, true);

    new Uint8Array(buffer, 44).set(pcmBytes);
    return new Blob([buffer], { type: 'audio/wav' });
  }

  function concatPcmArrays(arrays) {
    let totalLen = 0;
    for (const a of arrays) totalLen += a.length;
    const result = new Uint8Array(totalLen);
    let offset = 0;
    for (const a of arrays) {
      result.set(a, offset);
      offset += a.length;
    }
    return result;
  }

  async function encodePcmToMp3Blob(pcmBytes, sampleRate = 24000, kbps = 96) {
    // lamejs (~150KB) chỉ cần khi thật sự xuất MP3 -> nạp theo nhu cầu
    let Lame = window.lamejs || globalThis.lamejs;
    if ((!Lame || !Lame.Mp3Encoder) && typeof window.ensureLib === 'function') {
      try {
        await window.ensureLib('lamejs');
      } catch (_) {}
      Lame = window.lamejs || globalThis.lamejs;
    }
    if (!Lame || !Lame.Mp3Encoder) {
      throw new Error('Thư viện nén MP3 (lamejs) chưa được nạp!');
    }
    let samples;
    if (pcmBytes instanceof Int16Array) {
      samples = pcmBytes;
    } else if (pcmBytes instanceof Uint8Array) {
      if (pcmBytes.byteOffset % 2 === 0) {
        samples = new Int16Array(pcmBytes.buffer, pcmBytes.byteOffset, pcmBytes.byteLength / 2);
      } else {
        const copy = new Uint8Array(pcmBytes.byteLength);
        copy.set(pcmBytes);
        samples = new Int16Array(copy.buffer, 0, copy.byteLength / 2);
      }
    } else {
      samples = new Int16Array(pcmBytes);
    }

    const mp3encoder = new Lame.Mp3Encoder(1, sampleRate, kbps);
    const mp3Data = [];
    const sampleBlockSize = 1152;
    for (let i = 0; i < samples.length; i += sampleBlockSize) {
      const chunk = samples.subarray(i, i + sampleBlockSize);
      const mp3buf = mp3encoder.encodeBuffer(chunk);
      if (mp3buf.length > 0) mp3Data.push(mp3buf);
    }
    const flushBuf = mp3encoder.flush();
    if (flushBuf.length > 0) mp3Data.push(flushBuf);

    return new Blob(mp3Data, { type: 'audio/mpeg' });
  }

  async function requestGeminiAudioWithFailover(payload, model, keyList, preferredIdx = 0) {
    const cleanKeys = (keyList || [])
      .map(k => {
        let clean = (k || '').trim();
        if (clean.startsWith('JVENC_') || clean.startsWith('ENC_')) {
          if (typeof deobfuscateKey === 'function') clean = deobfuscateKey(clean);
          else if (typeof window.deobfuscateKey === 'function')
            clean = window.deobfuscateKey(clean);
        }
        return clean;
      })
      .filter(Boolean);

    if (!cleanKeys.length) {
      throw new Error(
        'Chưa có API Key Google nào hợp lệ trong Jarvis AI! Hãy mở Cài đặt để thêm key.'
      );
    }

    // Trích xuất văn bản, giọng đọc và chỉ dẫn phong cách
    let textToRead = '';
    let voiceName = 'Charon';
    let styleInstruction =
      'Bạn là trợ lý AI Jarvis với giọng nam giới Nam Bộ. Hãy đọc toàn bộ văn bản được cung cấp với phát âm tiếng Việt chuẩn phương ngữ Nam Bộ (miền Nam Việt Nam), ngữ điệu tự nhiên, ấm áp, thân thiện, gần gũi, rõ ràng từng chữ, tuyệt đối không dùng giọng robot hay giọng người nước ngoài.';

    if (typeof payload === 'string') {
      textToRead = payload;
    } else if (payload && typeof payload === 'object') {
      if (payload.text) textToRead = payload.text;
      else if (payload.contents?.[0]?.parts?.[0]?.text)
        textToRead = payload.contents[0].parts[0].text;
      else if (payload.input?.[0]?.content?.[0]?.text)
        textToRead = payload.input[0].content[0].text;

      if (payload.voice) voiceName = payload.voice;
      else if (
        payload.generationConfig?.speechConfig?.voiceConfig?.prebuiltVoiceConfig?.voiceName
      ) {
        voiceName = payload.generationConfig.speechConfig.voiceConfig.prebuiltVoiceConfig.voiceName;
      } else if (payload.generation_config?.speech_config?.[0]?.voice) {
        voiceName = payload.generation_config.speech_config[0].voice;
      } else {
        voiceName =
          (typeof $ === 'function' ? $('tts-voice-select')?.value : null) ||
          (typeof ls !== 'undefined' ? ls.getItem('jarvis_tts_voice') : null) ||
          'Charon';
      }

      if (payload.style) styleInstruction = payload.style;
      else if (payload.systemInstruction?.parts?.[0]?.text)
        styleInstruction = payload.systemInstruction.parts[0].text;
      else if (payload.input?.[0]?.content?.[0]?.annotations?.[0]?.style) {
        styleInstruction = payload.input[0].content[0].annotations[0].style;
      }
    }

    if (textToRead.startsWith('[Style:')) {
      const endBracket = textToRead.indexOf(']\n');
      if (endBracket !== -1) {
        const extractedStyle = textToRead.slice(7, endBracket).trim();
        if (extractedStyle) styleInstruction = extractedStyle;
        textToRead = textToRead.slice(endBracket + 2).trim();
      }
    }

    textToRead = (textToRead || '').trim();
    if (!textToRead) throw new Error('Không có nội dung văn bản để đọc');

    // Danh sách mô hình TTS chính thức của Google Gemini (Interactions API)
    const requestedModel = (model || '').trim();
    const candidateModels = [];
    if (requestedModel && !requestedModel.includes('2.0') && !requestedModel.includes('2.5')) {
      candidateModels.push(requestedModel);
    }
    if (!candidateModels.includes('gemini-3.8-flash-lite-tts'))
      candidateModels.push('gemini-3.8-flash-lite-tts');
    if (!candidateModels.includes('gemini-3.8-flash-tts'))
      candidateModels.push('gemini-3.8-flash-tts');

    let curIdx = preferredIdx % cleanKeys.length;
    let lastErr = null;

    for (const currentModel of candidateModels) {
      let attempts = 0;
      while (attempts < cleanKeys.length) {
        const key = cleanKeys[curIdx];
        const masked = key.length > 8 ? key.substring(0, 4) + '...' + key.slice(-4) : '***';

        try {
          // Gọi Google Gemini Interactions API (Chuẩn GA chính thức cho Text-to-Speech)
          const interactionsUrl = `https://generativelanguage.googleapis.com/v1beta/interactions?key=${encodeURIComponent(key)}`;
          const interactionsBody = {
            model: currentModel,
            input: [
              {
                type: 'user_input',
                content: [
                  {
                    type: 'text',
                    text: textToRead,
                    annotations: [
                      {
                        type: 'speech_metadata',
                        style: styleInstruction,
                      },
                    ],
                  },
                ],
              },
            ],
            response_format: { type: 'audio' },
            generation_config: {
              speech_config: [{ voice: voiceName }],
            },
          };

          const res = await fetch(interactionsUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': key,
            },
            body: JSON.stringify(interactionsBody),
          });

          if (res.ok) {
            const json = await res.json();
            let base64Audio = json.output_audio?.data || null;
            if (!base64Audio && Array.isArray(json.steps)) {
              for (const step of json.steps) {
                if (step.type === 'model_output' && Array.isArray(step.content)) {
                  for (const item of step.content) {
                    if (item.type === 'audio' && item.data) {
                      base64Audio = item.data;
                      break;
                    }
                  }
                }
                if (base64Audio) break;
              }
            }

            if (base64Audio) {
              // Tạo bridge tương thích cho cả code mới và các hàm cũ
              const bridgeData = {
                ...json,
                candidates: [
                  {
                    content: {
                      parts: [
                        {
                          inlineData: {
                            mimeType: 'audio/wav',
                            data: base64Audio,
                          },
                        },
                      ],
                    },
                  },
                ],
                output_audio: {
                  data: base64Audio,
                  mime_type: 'audio/wav',
                },
              };

              return {
                data: bridgeData,
                outputAudioData: base64Audio,
                successIdx: curIdx,
                usedModel: currentModel,
              };
            }
          }

          const errText = await res.text();
          console.warn(
            `[TTS Interactions] Key #${curIdx + 1} (${masked}) HTTP ${res.status}:`,
            errText
          );

          // Nếu model trả về 404 hoặc không hỗ trợ, ngắt để thử model tiếp theo
          if (
            res.status === 404 ||
            (res.status === 400 && errText.toLowerCase().includes('not supported'))
          ) {
            lastErr = new Error(`HTTP ${res.status}: Mô hình ${currentModel} không khả dụng.`);
            break;
          }

          // Quá tải Quota (429) hoặc Quyền (403) -> Xoay sang key tiếp theo
          if (res.status === 429) {
            if (typeof showToast === 'function')
              showToast(
                `⚠️ Key #${curIdx + 1} quá tải tạm thời (429), xoay sang Key kế tiếp...`,
                'warning'
              );
          } else if (res.status === 403) {
            if (typeof showToast === 'function')
              showToast(
                `⚠️ Key #${curIdx + 1} bị chặn quyền (403), xoay sang Key kế tiếp...`,
                'warning'
              );
          }

          lastErr = new Error(`HTTP ${res.status}: ${errText}`);
          curIdx = (curIdx + 1) % cleanKeys.length;
          attempts++;
        } catch (e) {
          console.warn(`Key #${curIdx + 1} lỗi kết nối:`, e);
          lastErr = e;
          curIdx = (curIdx + 1) % cleanKeys.length;
          attempts++;
        }
      }
    }

    throw new Error(`Không thể tạo âm thanh! Lỗi: ${lastErr ? lastErr.message : 'Unknown'}`);
  }
  window.requestGeminiAudioWithFailover = requestGeminiAudioWithFailover;

  function formatFileSize(bytes) {
    if (!bytes) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  window.JarvisTTSAudioEngine = {
    splitTextIntoSmartChunks,
    parseWav,
    createWavBlob,
    concatPcmArrays,
    encodePcmToMp3Blob,
    requestGeminiAudioWithFailover,
    formatFileSize,
    formatDuration,
  };
})();
