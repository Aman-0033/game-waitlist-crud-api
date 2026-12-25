import { randomUUID } from 'node:crypto';

/**
 * Isolated in-memory repository for waitlist entries.
 * Note: Records are not persistent across server restarts.
 */
export class InMemoryWaitlistRepository {
  constructor(seedEntries = []) {
    this.entries = new Map();
    for (const seed of seedEntries) {
      const id = seed.id ?? randomUUID();
      this.entries.set(id, {
        id,
        name: seed.name,
        email: seed.email,
        platform: seed.platform ?? null,
        createdAt: seed.createdAt ?? new Date().toISOString(),
      });
    }
  }

  async findAll({ search = '', platform = '' } = {}) {
    const normalizedSearch = search.trim().toLowerCase();
    const normalizedPlatform = platform.trim().toLowerCase();

    const results = [];
    for (const entry of this.entries.values()) {
      if (normalizedPlatform && normalizedPlatform !== 'all') {
        const entryPlatform = (entry.platform ?? '').toLowerCase();
        if (entryPlatform !== normalizedPlatform) {
          continue;
        }
      }

      if (normalizedSearch) {
        const haystack = [entry.name, entry.email, entry.platform ?? ''].join(' ').toLowerCase();
        if (!haystack.includes(normalizedSearch)) {
          continue;
        }
      }

      results.push({ ...entry });
    }

    return results.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }

  async findById(id) {
    const entry = this.entries.get(id);
    return entry ? { ...entry } : null;
  }

  async findByEmail(email) {
    const target = email.trim().toLowerCase();
    for (const entry of this.entries.values()) {
      if (entry.email.toLowerCase() === target) {
        return { ...entry };
      }
    }
    return null;
  }

  async create({ name, email, platform = null }) {
    const entry = {
      id: randomUUID(),
      name,
      email,
      platform,
      createdAt: new Date().toISOString(),
    };
    this.entries.set(entry.id, entry);
    return { ...entry };
  }

  async update(id, { name, email, platform = null }) {
    const existing = this.entries.get(id);
    if (!existing) {
      return null;
    }

    const updated = {
      id: existing.id,
      name,
      email,
      platform,
      createdAt: existing.createdAt,
    };
    this.entries.set(id, updated);
    return { ...updated };
  }

  async delete(id) {
    const deleted = this.entries.delete(id);
    return deleted;
  }
}
