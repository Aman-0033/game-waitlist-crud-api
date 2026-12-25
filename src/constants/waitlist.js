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
export const EMAIL_REGEX = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

export const ANALYTICS_EVENT_MESSAGE =
  '[Analytics] User interacted with Game Waitlist CRUD API with Route Parameters';
