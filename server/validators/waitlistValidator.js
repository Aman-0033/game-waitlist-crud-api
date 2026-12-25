import {
  ALLOWED_PLATFORMS,
  EMAIL_MAX_LENGTH,
  EMAIL_REGEX,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  UUID_REGEX,
} from '../constants/waitlist.js';
import { AppError } from '../utils/errors.js';
import { sanitizeEmail, sanitizeText } from '../utils/sanitize.js';

export function validateIdParam(rawId) {
  if (typeof rawId !== 'string') {
    throw new AppError(400, 'INVALID_ID', 'The provided waitlist entry ID is invalid.');
  }

  const id = rawId.trim();
  if (!UUID_REGEX.test(id)) {
    throw new AppError(400, 'INVALID_ID', 'The provided waitlist entry ID is invalid.');
  }

  return id;
}

export function validateWaitlistPayload(rawBody) {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Please check the submitted information.', [
      { field: 'body', message: 'Request body must be a JSON object.' },
    ]);
  }

  const details = [];
  let name = '';
  let email = '';
  let platform = null;

  if (typeof rawBody.name !== 'string') {
    details.push({
      field: 'name',
      message: 'Full name is required and must be text.',
    });
  } else {
    name = sanitizeText(rawBody.name);
    if (name.length === 0) {
      details.push({
        field: 'name',
        message: 'Full name is required.',
      });
    } else if (name.length < NAME_MIN_LENGTH) {
      details.push({
        field: 'name',
        message: `Full name must be at least ${NAME_MIN_LENGTH} characters.`,
      });
    } else if (name.length > NAME_MAX_LENGTH) {
      details.push({
        field: 'name',
        message: `Full name must be ${NAME_MAX_LENGTH} characters or fewer.`,
      });
    }
  }

  if (typeof rawBody.email !== 'string') {
    details.push({
      field: 'email',
      message: 'Email address is required and must be text.',
    });
  } else {
    const rawTrimmed = rawBody.email.trim();
    email = sanitizeEmail(rawBody.email);
    if (email.length === 0) {
      details.push({
        field: 'email',
        message: 'Email address is required.',
      });
    } else if (rawTrimmed.toLowerCase() !== email) {
      details.push({
        field: 'email',
        message: 'Please enter a valid email address.',
      });
    } else if (email.length > EMAIL_MAX_LENGTH || !EMAIL_REGEX.test(email)) {
      details.push({
        field: 'email',
        message: 'Please enter a valid email address.',
      });
    }
  }

  if (rawBody.platform !== undefined && rawBody.platform !== null) {
    if (typeof rawBody.platform !== 'string') {
      details.push({
        field: 'platform',
        message: 'Platform must be a supported platform string.',
      });
    } else {
      const rawPlatform = rawBody.platform.trim();
      if (rawPlatform.length > 0) {
        const sanitizedPlatform = sanitizeText(rawPlatform);
        if (!ALLOWED_PLATFORMS.includes(sanitizedPlatform)) {
          details.push({
            field: 'platform',
            message: `Platform must be one of: ${ALLOWED_PLATFORMS.join(', ')}.`,
          });
        } else {
          platform = sanitizedPlatform;
        }
      }
    }
  }

  if (details.length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Please check the submitted information.', details);
  }

  return { name, email, platform };
}
