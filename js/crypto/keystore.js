/* ==========================================================================
   Jarvis AI - Encrypted Keystore (Phase 1)
   AES-GCM + PBKDF2 (SHA-256). Dùng để mã hoá API key at-rest.
   ========================================================================== */

const ENC_PREFIX = 'JVKS_';
const ITERATIONS = 100000;

function b64(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)));
}
function unb64(s) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out.buffer;
}

async function deriveKey(passphrase, salt) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, [
    'deriveKey',
  ]);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encrypt(plaintext, passphrase) {
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plaintext));
  return ENC_PREFIX + b64(salt) + '.' + b64(iv) + '.' + b64(ct);
}

export async function decrypt(blob, passphrase) {
  if (!String(blob || '').startsWith(ENC_PREFIX)) throw new Error('not encrypted');
  const parts = String(blob).slice(ENC_PREFIX.length).split('.');
  if (parts.length !== 3) throw new Error('bad format');
  const salt = unb64(parts[0]);
  const iv = unb64(parts[1]);
  const ct = unb64(parts[2]);
  const key = await deriveKey(passphrase, new Uint8Array(salt));
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(iv) }, key, ct);
  return new TextDecoder().decode(pt);
}

export function isEncrypted(blob) {
  return String(blob || '').startsWith(ENC_PREFIX);
}

export async function encryptObject(obj, passphrase) {
  return encrypt(JSON.stringify(obj), passphrase);
}

export async function decryptObject(blob, passphrase) {
  const txt = await decrypt(blob, passphrase);
  return JSON.parse(txt);
}

if (typeof window !== 'undefined') {
  window.keystore = { encrypt, decrypt, isEncrypted, encryptObject, decryptObject };
}
export default { encrypt, decrypt, isEncrypted, encryptObject, decryptObject };
