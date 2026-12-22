/* ==========================================================================
   Jarvis AI - RAG Studio Document Upload (Wave C split: js/rag/doc-upload.js)
   Trích từ js/rag.js (setupRAGListeners, khối "Tải lên tệp tài liệu RAG"):
   drop zone + chọn tệp, nhúng đa phương tiện (ảnh/audio/video) và PDF
   đa phương thức trực tiếp qua Gemini Embedding 2, fallback trích xuất text
   (readPDF/pdfjs/file.text) rồi indexDocument theo chunk. Classic IIFE expose
   window.JarvisRAGDocUpload; js/rag.js inject PRIMARY_EMBEDDING_MODEL,
   fileToBase64, getEmbedding, saveVectorItem, renderDocsList, indexDocument
   qua configure() để hành vi giữ nguyên tuyệt đối.
   ========================================================================== */
(function () {
  'use strict';

  /**
   * @typedef {Object} DocUploadDeps
   * @property {string} PRIMARY_EMBEDDING_MODEL
   * @property {(file: File) => Promise<{base64: string, mimeType: string}>} fileToBase64
   * @property {(input: any, options?: Object) => Promise<Array<number>|null>} getEmbedding
   * @property {(item: Object) => Promise<*>} saveVectorItem
   * @property {() => Promise<*>} renderDocsList
   * @property {(opts: {docName: string, text: string, onProgress?: Function}) => Promise<*>} indexDocument
   */
  /** @type {DocUploadDeps} */
  let deps = {
    PRIMARY_EMBEDDING_MODEL: 'gemini-embedding-2',
    fileToBase64: async () => ({ base64: '', mimeType: 'application/octet-stream' }),
    getEmbedding: async () => null,
    saveVectorItem: async () => {},
    renderDocsList: async () => {},
    indexDocument: async () => {},
  };

  /**
   * @param {Partial<DocUploadDeps>} next
   */
  function configure(next) {
    if (!next) return;
    deps = Object.assign({}, deps, next);
  }

  function setupDocUploadListeners() {
    const docFileInput = document.getElementById('rag-doc-file-input');
    const docDropZone = document.getElementById('rag-drop-zone');
    const btnProcessDoc = document.getElementById('btn-process-doc');

    if (docDropZone && docFileInput) {
      docDropZone.onclick = () => docFileInput.click();
      docDropZone.ondragover = e => {
        e.preventDefault();
        docDropZone.classList.add('dragover');
      };
      docDropZone.ondragleave = () => docDropZone.classList.remove('dragover');
      docDropZone.ondrop = e => {
        e.preventDefault();
        docDropZone.classList.remove('dragover');
        if (e.dataTransfer.files?.length) {
          docFileInput.files = e.dataTransfer.files;
          handleDocFileSelected(e.dataTransfer.files[0]);
        }
      };

      docFileInput.onchange = () => {
        if (docFileInput.files?.length) {
          handleDocFileSelected(docFileInput.files[0]);
        }
      };
    }

    function handleDocFileSelected(file) {
      const nameInput = document.getElementById('rag-doc-name-input');
      if (nameInput) nameInput.value = file.name;
    }

    if (btnProcessDoc) {
      btnProcessDoc.onclick = async () => {
        const nameInput = document.getElementById('rag-doc-name-input');
        const pasteInput = document.getElementById('rag-doc-paste-input');
        const file = docFileInput?.files?.[0];
        const docName = (nameInput?.value || '').trim() || (file ? file.name : 'Tài liệu dán');
        let textContent = (pasteInput?.value || '').trim();

        const isPdf =
          file &&
          (file.type === 'application/pdf' ||
            (file.name && file.name.toLowerCase().endsWith('.pdf')));
        const isMediaFile =
          file &&
          (file.type.startsWith('image/') ||
            file.type.startsWith('audio/') ||
            file.type.startsWith('video/') ||
            /\.(jpe?g|png|webp|gif|bmp|mp3|wav|m4a|ogg|mp4|webm|mov)$/i.test(file.name || ''));

        // 1. Tệp đa phương tiện thuần túy (ảnh, audio, video) -> Nhúng trực tiếp qua Gemini Embedding 2
        if (isMediaFile) {
          const progressBox = document.getElementById('rag-progress-box');
          const progressFill = document.getElementById('rag-progress-fill');
          const progressStatus = document.getElementById('rag-progress-status');

          if (progressBox) progressBox.style.display = 'block';
          if (progressStatus)
            progressStatus.innerText = `Đang nhúng vector đa phương tiện (${deps.PRIMARY_EMBEDDING_MODEL})...`;
          if (progressFill) progressFill.style.width = '60%';
          btnProcessDoc.disabled = true;

          try {
            const b64 = await deps.fileToBase64(file);
            const vector = await deps.getEmbedding({ inlineData: b64 }, { title: docName });
            const mediaTypeDesc =
              file.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp)$/i.test(file.name || '')
                ? 'Hình ảnh'
                : file.type.startsWith('audio/') || /\.(mp3|wav|m4a|ogg)$/i.test(file.name || '')
                  ? 'Âm thanh'
                  : 'Video';
            const item = {
              id: `media_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
              type: 'doc',
              docName,
              chunkIndex: 0,
              totalChunks: 1,
              title: `${docName} (${mediaTypeDesc})`,
              text: `[Tệp ${mediaTypeDesc}: ${docName} - Định dạng: ${b64.mimeType}]`,
              mediaType: b64.mimeType,
              vector,
              metadata: { docName, size: file.size, mimeType: b64.mimeType },
              createdAt: Date.now(),
            };
            await deps.saveVectorItem(item);
            if (progressFill) progressFill.style.width = '100%';
            if (progressStatus)
              progressStatus.innerText = 'Hoàn tất nhúng vector tệp đa phương tiện!';
            if (nameInput) nameInput.value = '';
            if (docFileInput) docFileInput.value = '';
            await deps.renderDocsList();
            if (typeof window.showToast === 'function') {
              window.showToast(
                `Đã nhúng thành công tệp ${mediaTypeDesc.toLowerCase()}: "${docName}"!`,
                'success'
              );
            }
          } catch (mErr) {
            console.error('Lỗi nhúng tệp đa phương tiện:', mErr);
            if (typeof window.showToast === 'function') {
              window.showToast(`Lỗi nhúng tệp: ${mErr.message}`, 'danger');
            }
          } finally {
            btnProcessDoc.disabled = false;
            setTimeout(() => {
              if (progressBox) progressBox.style.display = 'none';
            }, 2000);
          }
          return;
        }

        // 2. Tệp tài liệu (PDF, TXT, MD, CSV, ...) -> Đọc trích xuất text
        if (!textContent && file) {
          try {
            if (isPdf) {
              if (typeof window.readPDF === 'function') {
                textContent = await window.readPDF(file);
              } else if (window.pdfjsLib) {
                const p = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() })
                  .promise;
                let t = '';
                for (let i = 1; i <= p.numPages; i++) {
                  t +=
                    (await (await p.getPage(i)).getTextContent()).items.map(x => x.str).join(' ') +
                    '\n';
                }
                textContent = t;
              } else {
                console.warn('pdfjs chưa sẵn sàng trên trình duyệt.');
              }
            } else {
              textContent = await file.text();
            }
          } catch (readErr) {
            console.warn('Không trích xuất được text tự động từ tệp:', readErr);
          }
        }

        // 3. Fallback cho PDF scan hình ảnh (không trích xuất được text hoặc < 50 ký tự)
        // Gemini Embedding 2 hỗ trợ đọc tệp PDF đa phương thức trực tiếp nguyên bản!
        if (isPdf && (!textContent || textContent.trim().length < 50)) {
          const progressBox = document.getElementById('rag-progress-box');
          const progressFill = document.getElementById('rag-progress-fill');
          const progressStatus = document.getElementById('rag-progress-status');

          if (progressBox) progressBox.style.display = 'block';
          if (progressStatus)
            progressStatus.innerText = `Đang nhúng vector PDF đa phương thức (${deps.PRIMARY_EMBEDDING_MODEL})...`;
          if (progressFill) progressFill.style.width = '60%';
          btnProcessDoc.disabled = true;

          try {
            const b64 = await deps.fileToBase64(file);
            const vector = await deps.getEmbedding({ inlineData: b64 }, { title: docName });
            const item = {
              id: `pdf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
              type: 'doc',
              docName,
              chunkIndex: 0,
              totalChunks: 1,
              title: `${docName} (PDF Đa phương thức)`,
              text: `[Tài liệu PDF: ${docName} - Nhúng đa phương thức nguyên bản qua Gemini Embedding 2]`,
              mediaType: 'application/pdf',
              vector,
              metadata: { docName, size: file.size, mimeType: 'application/pdf' },
              createdAt: Date.now(),
            };
            await deps.saveVectorItem(item);
            if (progressFill) progressFill.style.width = '100%';
            if (progressStatus) progressStatus.innerText = 'Hoàn tất nhúng vector tài liệu PDF!';
            if (nameInput) nameInput.value = '';
            if (docFileInput) docFileInput.value = '';
            await deps.renderDocsList();
            if (typeof window.showToast === 'function') {
              window.showToast(
                `Đã nạp thành công tài liệu PDF đa phương thức: "${docName}"!`,
                'success'
              );
            }
          } catch (mErr) {
            console.error('Lỗi nhúng tệp PDF:', mErr);
            if (typeof window.showToast === 'function') {
              window.showToast(`Lỗi nhúng tệp PDF: ${mErr.message}`, 'danger');
            }
          } finally {
            btnProcessDoc.disabled = false;
            setTimeout(() => {
              if (progressBox) progressBox.style.display = 'none';
            }, 2000);
          }
          return;
        }

        if (!textContent) {
          if (typeof window.showToast === 'function') {
            window.showToast('Vui lòng chọn tệp hoặc dán văn bản để nạp vào RAG!', 'warning');
          }
          return;
        }

        const progressBox = document.getElementById('rag-progress-box');
        const progressFill = document.getElementById('rag-progress-fill');
        const progressStatus = document.getElementById('rag-progress-status');

        if (progressBox) progressBox.style.display = 'block';
        btnProcessDoc.disabled = true;

        try {
          await deps.indexDocument({
            docName,
            text: textContent,
            onProgress: p => {
              if (progressFill) progressFill.style.width = `${p.percent}%`;
              if (progressStatus) progressStatus.innerText = p.status;
            },
          });

          if (pasteInput) pasteInput.value = '';
          if (nameInput) nameInput.value = '';
          if (docFileInput) docFileInput.value = '';
          await deps.renderDocsList();
          if (typeof window.showToast === 'function') {
            window.showToast(
              `✓ Đã nạp thành công tài liệu "${docName}" vào RAG Studio!`,
              'success'
            );
          }
        } catch (idxErr) {
          if (typeof window.showToast === 'function') {
            window.showToast(`Lỗi xử lý RAG: ${idxErr.message}`, 'danger');
          }
        } finally {
          btnProcessDoc.disabled = false;
          setTimeout(() => {
            if (progressBox) progressBox.style.display = 'none';
          }, 2000);
        }
      };
    }
  }

  window.JarvisRAGDocUpload = {
    configure,
    setupDocUploadListeners,
  };
})();
