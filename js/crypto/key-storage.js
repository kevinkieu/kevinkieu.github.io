/* ==========================================================================
   Jarvis AI - Encrypted Key Storage (Phase 1.1)
   Adapter lưu API key at-rest đã mã hoá (AES-GCM qua keystore.js).
   Passphrase lấy từ window.__jarvisPassphrase (nếu có) hoặc passthrough plain.
   ========================================================================== */
import { encrypt, decrypt, isEncrypted } from './keystore.js';

const PASS_KEY = 'jarvis_keystore_passphrase';

function getPassphrase() {
  try {
    if (typeof window !== 'undefined' && window.__jarvisPassphrase)
      return window.__jarvisPassphrase;
  } catch (e) {
    void e;
  }
  try {
    return localStorage.getItem(PASS_KEY) || '';
  } catch (e) {
    void e;
    return '';
  }
}

export function setPassphrase(p) {
  try {
    localStorage.setItem(PASS_KEY, String(p || ''));
  } catch (e) {
    void e;
  }
  if (typeof window !== 'undefined') window.__jarvisPassphrase = p;
}

export async function storeKey(slotKey, plainValue) {
  const pass = getPassphrase();
  if (!pass) return plainValue; // passthrough
  if (!plainValue) return plainValue;
  return encrypt(String(plainValue), pass);
}

export async function loadKey(slotKey, storedValue) {
  const pass = getPassphrase();
  if (!storedValue) return '';
  if (isEncrypted(storedValue) && pass) {
    try {
      return await decrypt(storedValue, pass);
    } catch {
      return '';
    }
  }
  return storedValue;
}

export async function migratePlainToEncrypted(keyPrefix, count = 10) {
  const pass = getPassphrase();
  if (!pass) return 0;
  let migrated = 0;
  try {
    for (let i = 1; i <= count; i++) {
      const k = `${keyPrefix}_${i}`;
      const v = localStorage.getItem(k);
      if (v && !isEncrypted(v)) {
        const enc = await encrypt(v, pass);
        localStorage.setItem(k, enc);
        migrated++;
      }
    }
  } catch (e) {
    void e;
  }
  return migrated;
}

if (typeof window !== 'undefined') {
  window.secureKeyStorage = {
    storeKey,
    loadKey,
    migratePlainToEncrypted,
    setPassphrase,
    getPassphrase,
  };
}
export default { storeKey, loadKey, migratePlainToEncrypted, setPassphrase, getPassphrase };
