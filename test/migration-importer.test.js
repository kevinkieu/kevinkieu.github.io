import 'fake-indexeddb/auto';
import { describe, it, expect } from 'vitest';
import mod from '../js/storage/migration-importer.js';

describe('migration-importer.js', () => {
  it('throws when SQLite/OPFS not supported (jsdom)', async () => {
    await expect(mod.run()).rejects.toThrow();
  });
});
