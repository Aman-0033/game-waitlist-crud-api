import { FilterXSS } from 'xss';

const COLLAPSE_SPACES_REGEX = /\s+/g;
const DANGLING_OPEN_TAG_REGEX = /<[a-z!/][^>]*$/i;

function stripControlChars(value) {
  let out = '';
  for (const ch of value) {
    const code = ch.charCodeAt(0);
    out += code <= 31 || code === 127 ? ' ' : ch;
  }
  return out;
}

const NON_TEXT_TAGS = new Set([
  'script',
  'style',
  'iframe',
  'noscript',
  'object',
  'embed',
  'svg',
  'math',
]);

// Safe sentinels: ASCII control characters are stripped before FilterXSS runs,
// so \u0001 and \u0002 cannot collide with legitimate user text.
const OPEN_MARKER = '\u0001';
const CLOSE_MARKER = '\u0002';

const plainTextFilter = new FilterXSS({
  whiteList: {},
  escapeHtml: (value) => value,
  onIgnoreTag: (tag, _html, options) => {
    if (NON_TEXT_TAGS.has(tag.toLowerCase())) {
      return options.isClosing ? CLOSE_MARKER : OPEN_MARKER;
    }
    return '';
  },
});

function stripMarkedNonTextBlocks(input) {
  let result = '';
  let depth = 0;

  for (const ch of input) {
    if (ch === OPEN_MARKER) {
      depth += 1;
      continue;
    }
    if (ch === CLOSE_MARKER) {
      if (depth > 0) {
        depth -= 1;
      }
      continue;
    }
    if (depth === 0) {
      result += ch;
    }
  }

  return result;
}

/**
 * Sanitizes untrusted text to plain text before storing in React state or
 * submitting to the backend API.
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') {
    return '';
  }

  const withoutControlChars = stripControlChars(value);
  const filtered = stripMarkedNonTextBlocks(plainTextFilter.process(withoutControlChars)).replace(
    DANGLING_OPEN_TAG_REGEX,
    ''
  );

  return filtered.replace(COLLAPSE_SPACES_REGEX, ' ').trim();
}

/**
 * Sanitizes, trims, and lowercases untrusted email input.
 */
export function sanitizeEmail(value) {
  return sanitizeText(value).toLowerCase();
}
