import { ALLOWED_PLATFORMS } from '../constants/waitlist.js';
import { sanitizeEmail, sanitizeText } from '../utils/sanitize.js';

const rawApiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
const API_BASE_URL = (rawApiBaseUrl || '/api').replace(/\/+$/, '');
const WAITLIST_ENDPOINT = `${API_BASE_URL}/waitlist`;

export class WaitlistApiError extends Error {
  constructor(message, { status = 0, code = 'NETWORK_ERROR', details = null } = {}) {
    super(message);
    this.name = 'WaitlistApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function sanitizeEntryRecord(raw) {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const platform = typeof raw.platform === 'string' ? sanitizeText(raw.platform) : '';

  return {
    id: sanitizeText(String(raw.id ?? '')),
    name: sanitizeText(String(raw.name ?? '')),
    email: sanitizeEmail(String(raw.email ?? '')),
    platform: ALLOWED_PLATFORMS.includes(platform) ? platform : null,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : '',
  };
}

async function requestJson(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new WaitlistApiError(
      'Unable to reach the waitlist service. Please check your connection and try again.',
      { code: 'NETWORK_ERROR' }
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new WaitlistApiError(
      'Received an unexpected response from the server. Please try again.',
      { status: response.status, code: 'INVALID_RESPONSE' }
    );
  }

  if (!payload || typeof payload !== 'object' || typeof payload.success !== 'boolean') {
    throw new WaitlistApiError(
      'Received an unexpected response from the server. Please try again.',
      { status: response.status, code: 'INVALID_RESPONSE' }
    );
  }

  if (!response.ok || payload.success === false) {
    const serverMessage =
      typeof payload.error?.message === 'string' && payload.error.message.trim().length > 0
        ? payload.error.message
        : 'The request could not be completed. Please try again.';

    throw new WaitlistApiError(serverMessage, {
      status: response.status,
      code: typeof payload.error?.code === 'string' ? payload.error.code : 'REQUEST_FAILED',
      details: Array.isArray(payload.error?.details) ? payload.error.details : null,
    });
  }

  return payload.data;
}

export async function fetchWaitlistEntries() {
  const data = await requestJson(WAITLIST_ENDPOINT);
  if (!Array.isArray(data)) {
    throw new WaitlistApiError('Received an unexpected waitlist format from the server.', {
      code: 'INVALID_RESPONSE',
    });
  }
  return data.map(sanitizeEntryRecord).filter(Boolean);
}

export async function fetchWaitlistEntryById(id) {
  const data = await requestJson(`${WAITLIST_ENDPOINT}/${encodeURIComponent(id)}`);
  const entry = sanitizeEntryRecord(data);
  if (!entry) {
    throw new WaitlistApiError('Received an unexpected entry format from the server.', {
      code: 'INVALID_RESPONSE',
    });
  }
  return entry;
}

export async function createWaitlistEntry(payload) {
  const data = await requestJson(WAITLIST_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  const entry = sanitizeEntryRecord(data);
  if (!entry) {
    throw new WaitlistApiError('Received an unexpected entry format from the server.', {
      code: 'INVALID_RESPONSE',
    });
  }
  return entry;
}

export async function updateWaitlistEntry(id, payload) {
  const data = await requestJson(`${WAITLIST_ENDPOINT}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  const entry = sanitizeEntryRecord(data);
  if (!entry) {
    throw new WaitlistApiError('Received an unexpected entry format from the server.', {
      code: 'INVALID_RESPONSE',
    });
  }
  return entry;
}

export async function deleteWaitlistEntry(id) {
  const data = await requestJson(`${WAITLIST_ENDPOINT}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  return data;
}
