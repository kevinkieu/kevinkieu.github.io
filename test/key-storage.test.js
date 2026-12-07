import { describe, it, expect, beforeEach } from 'vitest';
import {
  setPassphrase,
  storeKey,
  loadKey,
  migratePlainToEncrypted,
} from '../js/crypto/key-storage.js';

describe('key-storage.js', () => {
  beforeEach(() => {
    localStorage.clear();
    setPassphrase('');
  });

  it('passthrough when no passphrase', async () => {
    const s = await storeKey('k', 'plain-secret');
    expect(s).toBe('plain-secret');
    const l = await loadKey('k', 'plain-secret');
    expect(l).toBe('plain-secret');
  });

  it('encrypts at rest when passphrase set', async () => {
    setPassphrase('pw123');
    const s = await storeKey('k', 'secret');
    expect(s.startsWith('JVKS_')).toBe(true);
    const l = await loadKey('k', s);
    expect(l).toBe('secret');
  });

  it('loadKey returns empty on wrong passphrase', async () => {
    setPassphrase('pw123');
    const s = await storeKey('k', 'secret');
    setPassphrase('other');
    const l = await loadKey('k', s);
    expect(l).toBe('');
  });

  it('migratePlainToEncrypted migrates plain slots', async () => {
    setPassphrase('pw123');
    localStorage.setItem('prov_api_1', 'key1');
    localStorage.setItem('prov_api_2', 'key2');
    const n = await migratePlainToEncrypted('prov_api', 2);
    expect(n).toBe(2);
    expect(localStorage.getItem('prov_api_1').startsWith('JVKS_')).toBe(true);
  });
});
