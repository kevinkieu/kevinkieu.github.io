// Extracted from js/send-pipeline.js — pure utilities, zero behavior change.
// Nạp theo nhu cầu: import từ send-pipeline.js.

/**
 * Trích xuất delta thinking & text từ chunk OpenAI-compat / OpenRouter / NVIDIA / ExLabs.
 * @param {object} delta - Delta object from stream chunk
 * @returns {{deltaThinking: string, deltaText: string}}
 */
export function extractCompatDelta(delta) {
  if (!delta) return { deltaThinking: '', deltaText: '' };
  let deltaThinking = delta.reasoning_content || delta.reasoning || delta.thought || '';
  if (!deltaThinking && Array.isArray(delta.reasoning_details)) {
    deltaThinking = delta.reasoning_details
      .map(x => (typeof x === 'string' ? x : x?.text || x?.summary || ''))
      .join('');
  }
  let deltaText = '';
  const rawContent = delta.content;
  if (Array.isArray(rawContent)) {
    for (const part of rawContent) {
      if (typeof part === 'string') {
        deltaText += part;
      } else if (part && typeof part === 'object') {
        if (part.type === 'thinking' || part.type === 'thought' || part.type === 'reasoning') {
          deltaThinking += part.thinking || part.text || '';
        } else if (typeof part.text === 'string') {
          deltaText += part.text;
        }
      }
    }
  } else if (typeof rawContent === 'string') {
    deltaText = rawContent;
  }
  return { deltaThinking, deltaText };
}

/**
 * Trích xuất chunkThinking & chunkContent từ chunk Google GenAI.
 * @param {object} chunk - Google GenAI chunk object
 * @returns {{chunkThinking: string, chunkContent: string}}
 */
export function extractGenAIChunkParts(chunk) {
  let chunkThinking = '';
  let chunkContent = '';
  const parts = chunk?.candidates?.[0]?.content?.parts;
  if (Array.isArray(parts)) {
    for (const part of parts) {
      if (part.thought) {
        const t =
          typeof part.thought === 'string'
            ? part.thought
            : typeof part.text === 'string'
              ? part.text
              : '';
        if (t) chunkThinking += t;
      } else if (typeof part.text === 'string') {
        chunkContent += part.text;
      }
    }
  }
  if (!chunkContent && chunk?.text) {
    chunkContent = chunk.text;
  }
  return { chunkThinking, chunkContent };
}
