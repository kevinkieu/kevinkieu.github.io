/* ==========================================================================
   Jarvis AI - OPFS helpers (Phase 1)
   ========================================================================== */
export function isOpfsSupported() {
  return (
    typeof navigator !== 'undefined' &&
    !!navigator.storage &&
    typeof navigator.storage.getDirectory === 'function'
  );
}

export async function getOpfsRoot() {
  if (!isOpfsSupported()) throw new Error('OPFS not supported');
  return navigator.storage.getDirectory();
}

export async function opfsGetFileHandle(name, create = false) {
  const root = await getOpfsRoot();
  return root.getFileHandle(name, { create });
}

export async function opfsReadText(name) {
  const handle = await opfsGetFileHandle(name, false);
  const file = await handle.getFile();
  return file.text();
}

export async function opfsWriteText(name, text) {
  const handle = await opfsGetFileHandle(name, true);
  const writable = await handle.createWritable();
  await writable.write(text);
  await writable.close();
  return true;
}

export async function opfsRemove(name) {
  const root = await getOpfsRoot();
  await root.removeEntry(name);
  return true;
}

export async function opfsList() {
  const root = await getOpfsRoot();
  const out = [];
  // @ts-expect-error root.entries exists at runtime
  for await (const [name] of root.entries()) out.push(name);
  return out;
}

if (typeof window !== 'undefined') {
  window.opfs = {
    isOpfsSupported,
    getOpfsRoot,
    opfsGetFileHandle,
    opfsReadText,
    opfsWriteText,
    opfsRemove,
    opfsList,
  };
}
export default {
  isOpfsSupported,
  getOpfsRoot,
  opfsGetFileHandle,
  opfsReadText,
  opfsWriteText,
  opfsRemove,
  opfsList,
};
