import { describe, it, expect } from 'vitest';
import { MigrationRunner, createMigration } from '../js/storage/migrations.js';

describe('migrations.js', () => {
  it('runs pending migrations in order', async () => {
    let version = 0;
    const calls = [];
    const runner = new MigrationRunner({
      getVersion: async () => version,
      setVersion: async v => {
        version = v;
      },
      migrations: [
        createMigration(1, async () => {
          calls.push('up1');
        }),
        createMigration(2, async () => {
          calls.push('up2');
        }),
      ],
    });
    const v = await runner.run();
    expect(v).toBe(2);
    expect(calls).toEqual(['up1', 'up2']);
  });

  it('skips already applied', async () => {
    let version = 1;
    const calls = [];
    const runner = new MigrationRunner({
      getVersion: async () => version,
      setVersion: async v => {
        version = v;
      },
      migrations: [
        createMigration(1, async () => {
          calls.push('up1');
        }),
        createMigration(2, async () => {
          calls.push('up2');
        }),
      ],
    });
    await runner.run();
    expect(calls).toEqual(['up2']);
  });

  it('rollback calls down in reverse', async () => {
    let version = 2;
    const calls = [];
    const runner = new MigrationRunner({
      getVersion: async () => version,
      setVersion: async v => {
        version = v;
      },
      migrations: [
        createMigration(
          1,
          async () => {},
          async () => {
            calls.push('down1');
          }
        ),
        createMigration(
          2,
          async () => {},
          async () => {
            calls.push('down2');
          }
        ),
      ],
    });
    await runner.rollback(0);
    expect(calls).toEqual(['down2', 'down1']);
    expect(version).toBe(0);
  });
});
