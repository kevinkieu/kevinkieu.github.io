import { describe, it, expect } from 'vitest';
import {
  encrypt,
  decrypt,
  isEncrypted,
  encryptObject,
  decryptObject,
} from '../js/crypto/keystore.js';

describe('keystore.js', () => {
  const pass = 'correct horse battery staple';

  it('roundtrips text', async () => {
    const blob = await encrypt('secret api key 123', pass);
    expect(isEncrypted(blob)).toBe(true);
    const out = await decrypt(blob, pass);
    expect(out).toBe('secret api key 123');
  });

  it('fails with wrong passphrase', async () => {
    const blob = await encrypt('hello', pass);
    await expect(decrypt(blob, 'wrong')).rejects.toThrow();
  });

  it('roundtrips object', async () => {
    const obj = { google: ['k1', 'k2'], idx: 1 };
    const blob = await encryptObject(obj, pass);
    const out = await decryptObject(blob, pass);
    expect(out).toEqual(obj);
  });

  it('isEncrypted false for plain', () => {
    expect(isEncrypted('plain text')).toBe(false);
  });
});
