/* ==========================================================================
   Jarvis AI - Migration runner (Phase 1)
   ========================================================================== */

export class MigrationRunner {
  constructor({ getVersion, setVersion, migrations }) {
    this.getVersion = getVersion;
    this.setVersion = setVersion;
    this.migrations = (migrations || []).slice().sort((a, b) => a.version - b.version);
  }

  async run() {
    const current = (await this.getVersion()) || 0;
    let v = current;
    for (const m of this.migrations) {
      if (m.version <= current) continue;
      await m.up();
      v = m.version;
      await this.setVersion(v);
    }
    return v;
  }

  async rollback(targetVersion) {
    const current = (await this.getVersion()) || 0;
    const toRun = this.migrations
      .filter(m => m.version <= current && m.version > targetVersion)
      .reverse();
    for (const m of toRun) {
      if (typeof m.down === 'function') await m.down();
    }
    await this.setVersion(targetVersion);
    return targetVersion;
  }
}

export function createMigration(version, up, down) {
  return { version, up, down };
}

if (typeof window !== 'undefined') {
  window.MigrationRunner = MigrationRunner;
  window.createMigration = createMigration;
}
export default { MigrationRunner, createMigration };
