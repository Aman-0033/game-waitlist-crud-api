export const ALLOWED_PLATFORMS = Object.freeze([
  'PC',
  'PlayStation',
  'Xbox',
  'Nintendo Switch',
  'Mobile',
]);

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 100;
export const EMAIL_MAX_LENGTH = 254;

export const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const EMAIL_REGEX = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

// Fictional non-PII sample entries loaded only when SEED_DEMO_DATA=true at runtime.
export const DEMO_SEED_ENTRIES = Object.freeze([
  {
    name: 'Elena Vance',
    email: 'elena.vance@example.com',
    platform: 'PC',
    createdAt: '2026-12-18T09:15:00.000Z',
  },
  {
    name: 'Marcus Chen',
    email: 'marcus.chen@example.com',
    platform: 'PlayStation',
    createdAt: '2026-12-19T14:40:00.000Z',
  },
  {
    name: 'Sora Takahashi',
    email: 'sora.takahashi@example.com',
    platform: 'Nintendo Switch',
    createdAt: '2026-12-20T11:05:00.000Z',
  },
  {
    name: 'David Okafor',
    email: 'david.okafor@example.com',
    platform: 'Xbox',
    createdAt: '2026-12-21T16:25:00.000Z',
  },
  {
    name: 'Priya Nair',
    email: 'priya.nair@example.com',
    platform: 'Mobile',
    createdAt: '2026-12-22T08:50:00.000Z',
  },
]);
