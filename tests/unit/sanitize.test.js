import { describe, expect, it } from 'vitest';
import {
  sanitizeEmail as serverSanitizeEmail,
  sanitizeText as serverSanitizeText,
} from '../../server/utils/sanitize.js';
import {
  sanitizeEmail as clientSanitizeEmail,
  sanitizeText as clientSanitizeText,
} from '../../src/utils/sanitize.js';

const sanitizers = [
  { label: 'server', sanitizeText: serverSanitizeText, sanitizeEmail: serverSanitizeEmail },
  { label: 'client', sanitizeText: clientSanitizeText, sanitizeEmail: clientSanitizeEmail },
];

describe.each(sanitizers)('$label sanitization utilities', ({ sanitizeText, sanitizeEmail }) => {
  it('strips <script> tags and their inner executable payload', () => {
    const result = sanitizeText('<script>alert("xss")</script>Ada Lovelace');
    expect(result).toBe('Ada Lovelace');
    expect(result).not.toMatch(/<script/i);
    expect(result).not.toMatch(/alert\(/i);
  });

  it('strips inline event handlers and dangerous HTML elements', () => {
    expect(sanitizeText('<img src="x" onerror="alert(1)">Grace Hopper')).toBe('Grace Hopper');
    expect(sanitizeText('<svg onload=alert(1)></svg>Linus')).toBe('Linus');
    expect(sanitizeText('<iframe src="javascript:alert(1)"></iframe>Alan')).toBe('Alan');
  });

  it('strips benign HTML formatting tags while keeping plain text', () => {
    expect(sanitizeText('<b>Sam</b> <i>Vance</i>')).toBe('Sam Vance');
    expect(sanitizeText('<a href="javascript:alert(1)">Click</a>')).toBe('Click');
  });

  it('returns an empty string when input contains only XSS markup', () => {
    expect(sanitizeText('<script>alert(1)</script>')).toBe('');
    expect(sanitizeText('<img src=x onerror=alert(1)>')).toBe('');
    expect(sanitizeText('<svg onload="fetch(\'https://evil.test\')">')).toBe('');
  });

  it('preserves safe punctuation and unicode characters without HTML double-escaping', () => {
    expect(sanitizeText("Conan O'Brien")).toBe("Conan O'Brien");
    expect(sanitizeText('José Álvarez')).toBe('José Álvarez');
    expect(sanitizeText('Alex-Marie & Co')).toBe('Alex-Marie & Co');
  });

  it('trims surrounding whitespace and strips ASCII control characters', () => {
    expect(sanitizeText('   Maya Lin\u0000\u0007   ')).toBe('Maya Lin');
  });

  it('handles non-string values safely by returning an empty string', () => {
    expect(sanitizeText(null)).toBe('');
    expect(sanitizeText(undefined)).toBe('');
    expect(sanitizeText(12345)).toBe('');
    expect(sanitizeText({ nested: 'value' })).toBe('');
  });

  it('sanitizes, trims, and lowercases email addresses', () => {
    expect(sanitizeEmail('  <script>alert(1)</script>Player@Example.COM  ')).toBe(
      'player@example.com'
    );
    expect(sanitizeEmail('  <b>USER</b>@domain.test ')).toBe('user@domain.test');
    expect(sanitizeEmail(null)).toBe('');
  });
});
