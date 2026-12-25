import { AppError } from '../utils/errors.js';
import { sanitizeText } from '../utils/sanitize.js';
import { validateIdParam, validateWaitlistPayload } from '../validators/waitlistValidator.js';

export function createWaitlistService(repository) {
  return {
    async listEntries(query = {}) {
      const search = typeof query.search === 'string' ? sanitizeText(query.search) : '';
      const platform = typeof query.platform === 'string' ? sanitizeText(query.platform) : '';
      return repository.findAll({ search, platform });
    },

    async getEntryById(rawId) {
      const id = validateIdParam(rawId);
      const entry = await repository.findById(id);
      if (!entry) {
        throw new AppError(404, 'NOT_FOUND', 'Waitlist entry not found.');
      }
      return entry;
    },

    async createEntry(rawBody) {
      const payload = validateWaitlistPayload(rawBody);
      const existing = await repository.findByEmail(payload.email);
      if (existing) {
        throw new AppError(409, 'CONFLICT', 'An entry with this email address already exists.');
      }
      return repository.create(payload);
    },

    async updateEntry(rawId, rawBody) {
      const id = validateIdParam(rawId);
      const existing = await repository.findById(id);
      if (!existing) {
        throw new AppError(404, 'NOT_FOUND', 'Waitlist entry not found.');
      }

      const payload = validateWaitlistPayload(rawBody);
      const emailOwner = await repository.findByEmail(payload.email);
      if (emailOwner && emailOwner.id !== id) {
        throw new AppError(409, 'CONFLICT', 'An entry with this email address already exists.');
      }

      const updated = await repository.update(id, payload);
      if (!updated) {
        throw new AppError(404, 'NOT_FOUND', 'Waitlist entry not found.');
      }
      return updated;
    },

    async deleteEntry(rawId) {
      const id = validateIdParam(rawId);
      const deleted = await repository.delete(id);
      if (!deleted) {
        throw new AppError(404, 'NOT_FOUND', 'Waitlist entry not found.');
      }
      return { id };
    },
  };
}
