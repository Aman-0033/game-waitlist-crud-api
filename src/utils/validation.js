import {
  ALLOWED_PLATFORMS,
  EMAIL_MAX_LENGTH,
  EMAIL_REGEX,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
} from '../constants/waitlist.js';
import { sanitizeEmail, sanitizeText } from './sanitize.js';

export function validateWaitlistForm(values) {
  const sanitizedName = sanitizeText(values.name);
  const rawEmailTrimmed = typeof values.email === 'string' ? values.email.trim() : '';
  const sanitizedEmail = sanitizeEmail(values.email);
  const rawPlatform = typeof values.platform === 'string' ? values.platform.trim() : '';
  const sanitizedPlatform = rawPlatform ? sanitizeText(rawPlatform) : '';

  const errors = {};

  if (!sanitizedName) {
    errors.name = 'Please enter a full name.';
  } else if (sanitizedName.length < NAME_MIN_LENGTH) {
    errors.name = `Full name must be at least ${NAME_MIN_LENGTH} characters.`;
  } else if (sanitizedName.length > NAME_MAX_LENGTH) {
    errors.name = `Full name must be ${NAME_MAX_LENGTH} characters or fewer.`;
  }

  if (!sanitizedEmail) {
    errors.email = 'Please enter an email address.';
  } else if (
    rawEmailTrimmed.toLowerCase() !== sanitizedEmail ||
    sanitizedEmail.length > EMAIL_MAX_LENGTH ||
    !EMAIL_REGEX.test(sanitizedEmail)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (rawPlatform && !ALLOWED_PLATFORMS.includes(sanitizedPlatform)) {
    errors.platform = 'Please choose a supported platform.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name: sanitizedName,
      email: sanitizedEmail,
      platform: sanitizedPlatform || null,
    },
  };
}
