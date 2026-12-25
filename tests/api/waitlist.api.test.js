import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../../server/app.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MISSING_UUID = '00000000-0000-4000-8000-000000000000';

function expectSuccessEnvelope(body) {
  expect(body).toHaveProperty('success', true);
  expect(body).toHaveProperty('data');
  expect(typeof body.message).toBe('string');
  expect(body.message.length).toBeGreaterThan(0);
}

function expectErrorEnvelope(body, expectedCode) {
  expect(body).toHaveProperty('success', false);
  expect(body).toHaveProperty('error');
  expect(body.error).toHaveProperty('code', expectedCode);
  expect(typeof body.error.message).toBe('string');
  expect(body.error.message.length).toBeGreaterThan(0);
  expect(body.error).not.toHaveProperty('stack');
  expect(JSON.stringify(body)).not.toMatch(/at\s+\w+\s*\(/);
}

async function seedEntry(app, overrides = {}) {
  const payload = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    platform: 'PC',
    ...overrides,
  };
  const response = await request(app).post('/api/waitlist').send(payload);
  expect(response.status).toBe(201);
  return response.body.data;
}

describe('Game Waitlist CRUD API (/api/waitlist)', () => {
  describe('GET /api/waitlist', () => {
    it('returns an empty list with consistent JSON envelope when no entries exist', async () => {
      const app = createApp();

      const res = await request(app).get('/api/waitlist');

      expect(res.status).toBe(200);
      expect(res.headers['content-type']).toMatch(/application\/json/);
      expectSuccessEnvelope(res.body);
      expect(res.body.data).toEqual([]);
    });

    it('returns all created waitlist entries with the expected data model', async () => {
      const app = createApp();
      await seedEntry(app, { name: 'Ada Lovelace', email: 'ada@example.com', platform: 'PC' });
      await seedEntry(app, {
        name: 'Grace Hopper',
        email: 'grace@example.com',
        platform: 'PlayStation',
      });

      const res = await request(app).get('/api/waitlist');

      expect(res.status).toBe(200);
      expectSuccessEnvelope(res.body);
      expect(res.body.data).toHaveLength(2);
      for (const entry of res.body.data) {
        expect(entry.id).toMatch(UUID_REGEX);
        expect(typeof entry.name).toBe('string');
        expect(typeof entry.email).toBe('string');
        expect(entry).toHaveProperty('platform');
        expect(Number.isNaN(Date.parse(entry.createdAt))).toBe(false);
      }
    });

    it('supports case-insensitive search and platform query filtering', async () => {
      const app = createApp();
      await seedEntry(app, { name: 'Ada Lovelace', email: 'ada@example.com', platform: 'PC' });
      await seedEntry(app, { name: 'Grace Hopper', email: 'grace@example.com', platform: 'Xbox' });
      await seedEntry(app, {
        name: 'Katherine Johnson',
        email: 'katherine@example.com',
        platform: 'PC',
      });

      const bySearch = await request(app).get('/api/waitlist?search=hopper');
      expect(bySearch.status).toBe(200);
      expectSuccessEnvelope(bySearch.body);
      expect(bySearch.body.data).toHaveLength(1);
      expect(bySearch.body.data[0].name).toBe('Grace Hopper');

      const byPlatform = await request(app).get('/api/waitlist?platform=PC');
      expect(byPlatform.status).toBe(200);
      expectSuccessEnvelope(byPlatform.body);
      expect(byPlatform.body.data).toHaveLength(2);

      const noMatch = await request(app).get('/api/waitlist?search=nonexistent-player');
      expect(noMatch.status).toBe(200);
      expectSuccessEnvelope(noMatch.body);
      expect(noMatch.body.data).toEqual([]);
    });
  });

  describe('GET /api/waitlist/:id', () => {
    it('returns an individual entry using the route parameter', async () => {
      const app = createApp();
      const created = await seedEntry(app, {
        name: 'Alan Turing',
        email: 'alan@example.com',
        platform: 'Nintendo Switch',
      });

      const res = await request(app).get(`/api/waitlist/${created.id}`);

      expect(res.status).toBe(200);
      expectSuccessEnvelope(res.body);
      expect(res.body.data).toEqual(created);
    });

    it('returns 400 INVALID_ID for malformed route parameters', async () => {
      const app = createApp();
      const invalidIds = [
        'abc',
        '12345',
        'not-a-uuid',
        '<script>alert(1)</script>',
        "1' OR '1'='1",
      ];

      for (const invalidId of invalidIds) {
        const res = await request(app).get(`/api/waitlist/${encodeURIComponent(invalidId)}`);
        expect(res.status).toBe(400);
        expectErrorEnvelope(res.body, 'INVALID_ID');
      }
    });

    it('returns 404 NOT_FOUND when the valid UUID does not exist', async () => {
      const app = createApp();

      const res = await request(app).get(`/api/waitlist/${MISSING_UUID}`);

      expect(res.status).toBe(404);
      expectErrorEnvelope(res.body, 'NOT_FOUND');
    });
  });

  describe('POST /api/waitlist', () => {
    it('creates a new waitlist entry with server-generated id and createdAt', async () => {
      const app = createApp();

      const res = await request(app).post('/api/waitlist').send({
        name: '  Maya Lin  ',
        email: '  MAYA@EXAMPLE.COM  ',
        platform: 'PlayStation',
        id: '99999999-9999-4999-8999-999999999999',
        createdAt: '1999-01-01T00:00:00.000Z',
      });

      expect(res.status).toBe(201);
      expect(res.headers.location).toBe(`/api/waitlist/${res.body.data.id}`);
      expectSuccessEnvelope(res.body);
      expect(res.body.data.id).toMatch(UUID_REGEX);
      expect(res.body.data.id).not.toBe('99999999-9999-4999-8999-999999999999');
      expect(res.body.data.name).toBe('Maya Lin');
      expect(res.body.data.email).toBe('maya@example.com');
      expect(res.body.data.platform).toBe('PlayStation');
      expect(res.body.data.createdAt).not.toBe('1999-01-01T00:00:00.000Z');
      expect(Number.isNaN(Date.parse(res.body.data.createdAt))).toBe(false);
    });

    it('allows omitting the optional platform field and normalizes it to null', async () => {
      const app = createApp();

      const omittedRes = await request(app).post('/api/waitlist').send({
        name: 'Alex Mercer',
        email: 'alex@example.com',
      });
      expect(omittedRes.status).toBe(201);
      expect(omittedRes.body.data.platform).toBeNull();

      const blankRes = await request(app).post('/api/waitlist').send({
        name: 'Samus Aran',
        email: 'samus@example.com',
        platform: '',
      });
      expect(blankRes.status).toBe(201);
      expect(blankRes.body.data.platform).toBeNull();
    });

    it('accepts all supported gaming platforms', async () => {
      const app = createApp();
      const platforms = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'];

      for (const [index, platform] of platforms.entries()) {
        const res = await request(app).post('/api/waitlist').send({
          name: `Player ${index + 1}`,
          email: `player${index + 1}@example.com`,
          platform,
        });
        expect(res.status).toBe(201);
        expect(res.body.data.platform).toBe(platform);
      }
    });

    it('returns 409 CONFLICT for duplicate email addresses (case-insensitive)', async () => {
      const app = createApp();
      await seedEntry(app, { name: 'First Player', email: 'unique@example.com' });

      const duplicate = await request(app).post('/api/waitlist').send({
        name: 'Second Player',
        email: 'UNIQUE@example.com',
      });

      expect(duplicate.status).toBe(409);
      expectErrorEnvelope(duplicate.body, 'CONFLICT');
    });

    it('validates missing, empty, overly long, and malformed inputs', async () => {
      const app = createApp();

      const invalidPayloads = [
        {},
        { name: '', email: '' },
        { name: 'A', email: 'valid@example.com' },
        { name: '   ', email: 'valid@example.com' },
        { name: 'X'.repeat(101), email: 'valid@example.com' },
        { name: 'Valid Name', email: 'not-an-email' },
        { name: 'Valid Name', email: 'missing-domain@' },
        { name: 'Valid Name', email: '@missing-local.com' },
        { name: 'Valid Name', email: 'valid@example.com', platform: 'Dreamcast 9000' },
        { name: 1234, email: 'valid@example.com' },
        { name: 'Valid Name', email: ['valid@example.com'] },
        { name: 'Valid Name', email: 'valid@example.com', platform: { name: 'PC' } },
      ];

      for (const payload of invalidPayloads) {
        const res = await request(app).post('/api/waitlist').send(payload);
        expect(res.status).toBe(400);
        expectErrorEnvelope(res.body, 'VALIDATION_ERROR');
      }

      const emptyBodyRes = await request(app).post('/api/waitlist').send({});
      expect(Array.isArray(emptyBodyRes.body.error.details)).toBe(true);
      const invalidFields = emptyBodyRes.body.error.details.map((item) => item.field);
      expect(invalidFields).toEqual(expect.arrayContaining(['name', 'email']));
    });

    it('returns 400 INVALID_JSON for malformed JSON bodies without exposing stack traces', async () => {
      const app = createApp();

      const res = await request(app)
        .post('/api/waitlist')
        .set('Content-Type', 'application/json')
        .send('{"name": "Broken JSON"');

      expect(res.status).toBe(400);
      expectErrorEnvelope(res.body, 'INVALID_JSON');
    });

    it('sanitizes XSS payloads before storing them and rejects script-only values', async () => {
      const app = createApp();

      const scriptInName = await request(app).post('/api/waitlist').send({
        name: '<script>alert("xss")</script>Ada Lovelace',
        email: 'xss1@example.com',
        platform: 'PC',
      });
      expect(scriptInName.status).toBe(201);
      expect(scriptInName.body.data.name).toBe('Ada Lovelace');
      expect(scriptInName.body.data.name).not.toMatch(/<script|alert\(/i);

      const persisted = await request(app).get(`/api/waitlist/${scriptInName.body.data.id}`);
      expect(persisted.status).toBe(200);
      expect(persisted.body.data.name).toBe('Ada Lovelace');

      const imgHandler = await request(app).post('/api/waitlist').send({
        name: '<img src="x" onerror="alert(1)">Grace Hopper',
        email: 'xss2@example.com',
      });
      expect(imgHandler.status).toBe(201);
      expect(imgHandler.body.data.name).toBe('Grace Hopper');
      expect(imgHandler.body.data.name).not.toMatch(/<img|onerror|alert\(/i);

      const scriptOnly = await request(app).post('/api/waitlist').send({
        name: '<script>alert(1)</script>',
        email: 'xss3@example.com',
      });
      expect(scriptOnly.status).toBe(400);
      expectErrorEnvelope(scriptOnly.body, 'VALIDATION_ERROR');

      const scriptInPlatform = await request(app).post('/api/waitlist').send({
        name: 'Clean Player',
        email: 'xss4@example.com',
        platform: '<script>alert(1)</script>',
      });
      expect(scriptInPlatform.status).toBe(400);
      expectErrorEnvelope(scriptInPlatform.body, 'VALIDATION_ERROR');

      const scriptInEmail = await request(app).post('/api/waitlist').send({
        name: 'Clean Player',
        email: '<script>alert(1)</script>@example.com',
      });
      expect(scriptInEmail.status).toBe(400);
      expectErrorEnvelope(scriptInEmail.body, 'VALIDATION_ERROR');

      const listRes = await request(app).get('/api/waitlist');
      expect(listRes.body.data).toHaveLength(2);
    });

    it('preserves legitimate apostrophes without HTML double-escaping', async () => {
      const app = createApp();
      const created = await seedEntry(app, {
        name: "Conan O'Brien",
        email: 'conan@example.com',
      });
      expect(created.name).toBe("Conan O'Brien");
    });
  });

  describe('PUT /api/waitlist/:id', () => {
    it('updates an existing entry while preserving id and createdAt', async () => {
      const app = createApp();
      const created = await seedEntry(app, {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        platform: 'PC',
      });

      const res = await request(app).put(`/api/waitlist/${created.id}`).send({
        name: '<script>alert(1)</script>Ada Byron',
        email: 'ada@example.com',
        platform: 'Xbox',
        id: MISSING_UUID,
        createdAt: '2000-01-01T00:00:00.000Z',
      });

      expect(res.status).toBe(200);
      expectSuccessEnvelope(res.body);
      expect(res.body.data).toEqual({
        id: created.id,
        name: 'Ada Byron',
        email: 'ada@example.com',
        platform: 'Xbox',
        createdAt: created.createdAt,
      });
    });

    it('allows clearing the optional platform field on update', async () => {
      const app = createApp();
      const created = await seedEntry(app, {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        platform: 'PC',
      });

      const res = await request(app).put(`/api/waitlist/${created.id}`).send({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        platform: '',
      });

      expect(res.status).toBe(200);
      expect(res.body.data.platform).toBeNull();
    });

    it('returns 409 CONFLICT when updating email to another entry email', async () => {
      const app = createApp();
      await seedEntry(app, { name: 'Player One', email: 'one@example.com' });
      const second = await seedEntry(app, { name: 'Player Two', email: 'two@example.com' });

      const res = await request(app).put(`/api/waitlist/${second.id}`).send({
        name: 'Player Two',
        email: 'ONE@example.com',
        platform: 'Mobile',
      });

      expect(res.status).toBe(409);
      expectErrorEnvelope(res.body, 'CONFLICT');
    });

    it('returns 400 INVALID_ID for malformed ids and 404 NOT_FOUND for missing ids', async () => {
      const app = createApp();

      const badIdRes = await request(app).put('/api/waitlist/invalid-id').send({
        name: 'Valid Name',
        email: 'valid@example.com',
      });
      expect(badIdRes.status).toBe(400);
      expectErrorEnvelope(badIdRes.body, 'INVALID_ID');

      const missingRes = await request(app).put(`/api/waitlist/${MISSING_UUID}`).send({
        name: 'Valid Name',
        email: 'valid@example.com',
      });
      expect(missingRes.status).toBe(404);
      expectErrorEnvelope(missingRes.body, 'NOT_FOUND');
    });

    it('returns 400 VALIDATION_ERROR without mutating the stored record on invalid payload', async () => {
      const app = createApp();
      const created = await seedEntry(app, {
        name: 'Original Name',
        email: 'original@example.com',
        platform: 'PC',
      });

      const res = await request(app).put(`/api/waitlist/${created.id}`).send({
        name: 'X',
        email: 'invalid-email',
      });
      expect(res.status).toBe(400);
      expectErrorEnvelope(res.body, 'VALIDATION_ERROR');

      const check = await request(app).get(`/api/waitlist/${created.id}`);
      expect(check.body.data).toEqual(created);
    });
  });

  describe('DELETE /api/waitlist/:id', () => {
    it('deletes an existing entry and returns 404 on subsequent lookup', async () => {
      const app = createApp();
      const created = await seedEntry(app, {
        name: 'Delete Me',
        email: 'delete@example.com',
      });

      const deleteRes = await request(app).delete(`/api/waitlist/${created.id}`);
      expect(deleteRes.status).toBe(200);
      expectSuccessEnvelope(deleteRes.body);
      expect(deleteRes.body.data).toEqual({ id: created.id });

      const getRes = await request(app).get(`/api/waitlist/${created.id}`);
      expect(getRes.status).toBe(404);
      expectErrorEnvelope(getRes.body, 'NOT_FOUND');
    });

    it('returns 400 INVALID_ID for malformed ids and 404 NOT_FOUND for missing ids', async () => {
      const app = createApp();

      const badIdRes = await request(app).delete('/api/waitlist/not-a-uuid');
      expect(badIdRes.status).toBe(400);
      expectErrorEnvelope(badIdRes.body, 'INVALID_ID');

      const missingRes = await request(app).delete(`/api/waitlist/${MISSING_UUID}`);
      expect(missingRes.status).toBe(404);
      expectErrorEnvelope(missingRes.body, 'NOT_FOUND');
    });
  });

  describe('Error handling, unknown routes, and PII logging safeguards', () => {
    it('returns 404 NOT_FOUND with consistent envelope for unknown routes', async () => {
      const app = createApp();

      const res = await request(app).get('/api/unknown-resource');
      expect(res.status).toBe(404);
      expectErrorEnvelope(res.body, 'NOT_FOUND');
    });

    it('handles unexpected internal errors safely without leaking internals', async () => {
      const failingRepository = {
        findAll: async () => {
          throw new Error('SENSITIVE_INTERNAL_SECRET');
        },
        findById: async () => {
          throw new Error('SENSITIVE_INTERNAL_SECRET');
        },
        findByEmail: async () => {
          throw new Error('SENSITIVE_INTERNAL_SECRET');
        },
        create: async () => {
          throw new Error('SENSITIVE_INTERNAL_SECRET');
        },
        update: async () => {
          throw new Error('SENSITIVE_INTERNAL_SECRET');
        },
        delete: async () => {
          throw new Error('SENSITIVE_INTERNAL_SECRET');
        },
      };
      const app = createApp({ repository: failingRepository });

      const res = await request(app).get('/api/waitlist');
      expect(res.status).toBe(500);
      expectErrorEnvelope(res.body, 'INTERNAL_ERROR');
      expect(JSON.stringify(res.body)).not.toContain('SENSITIVE_INTERNAL_SECRET');
    });

    it('never logs private user information during API operations', async () => {
      const logSpies = [
        vi.spyOn(console, 'log').mockImplementation(() => {}),
        vi.spyOn(console, 'info').mockImplementation(() => {}),
        vi.spyOn(console, 'warn').mockImplementation(() => {}),
        vi.spyOn(console, 'error').mockImplementation(() => {}),
      ];
      const app = createApp();
      const privateName = 'Confidential Tester';
      const privateEmail = 'private-person@example.com';

      const created = await seedEntry(app, { name: privateName, email: privateEmail });
      await request(app).get(`/api/waitlist/${created.id}`);
      await request(app).put(`/api/waitlist/${created.id}`).send({
        name: privateName,
        email: privateEmail,
        platform: 'PC',
      });
      await request(app).delete(`/api/waitlist/${created.id}`);

      const combinedLogs = logSpies
        .flatMap((spy) => spy.mock.calls.flat())
        .map((arg) => String(arg))
        .join(' ');
      expect(combinedLogs).not.toContain(privateName);
      expect(combinedLogs).not.toContain(privateEmail);
    });
  });
});
