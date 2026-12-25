import sanitizeHtml from 'sanitize-html';

const COLLAPSE_SPACES_REGEX = /\s+/g;

function stripControlChars(value) {
  let out = '';
  for (const ch of value) {
    const code = ch.charCodeAt(0);
    out += code <= 31 || code === 127 ? ' ' : ch;
  }
  return out;
}

const SANITIZE_OPTIONS = {
  allowedTags: [],
  allowedAttributes: {},
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'noscript',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
  ],
};

function stripDangerousTags(value) {
  return sanitizeHtml(value, SANITIZE_OPTIONS);
}

/**
 * Sanitizes untrusted user text to plain text using sanitize-html.
 * Strips HTML tags and executable payloads while preserving safe plain-text
 * punctuation (such as apostrophes and ampersands) without double-escaping.
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') {
    return '';
  }

  const withoutControlChars = stripControlChars(value);
  const cleaned = stripDangerousTags(withoutControlChars);

  return cleaned
    .replace(/&amp;/g, '&')
    .replace(COLLAPSE_SPACES_REGEX, ' ')
    .trim();
}

/**
 * Sanitizes, trims, and lowercases untrusted email input.
 */
export function sanitizeEmail(value) {
  return sanitizeText(value).toLowerCase();
}
