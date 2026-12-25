import { sendSuccess } from '../utils/response.js';

export function createWaitlistController(waitlistService) {
  return {
    async listEntries(req, res, next) {
      try {
        const entries = await waitlistService.listEntries(req.query);
        sendSuccess(res, {
          statusCode: 200,
          data: entries,
          message: 'Waitlist entries retrieved successfully',
        });
      } catch (error) {
        next(error);
      }
    },

    async getEntry(req, res, next) {
      try {
        const entry = await waitlistService.getEntryById(req.params.id);
        sendSuccess(res, {
          statusCode: 200,
          data: entry,
          message: 'Waitlist entry retrieved successfully',
        });
      } catch (error) {
        next(error);
      }
    },

    async createEntry(req, res, next) {
      try {
        const entry = await waitlistService.createEntry(req.body);
        res.location(`/api/waitlist/${entry.id}`);
        sendSuccess(res, {
          statusCode: 201,
          data: entry,
          message: 'Waitlist entry created successfully',
        });
      } catch (error) {
        next(error);
      }
    },

    async updateEntry(req, res, next) {
      try {
        const entry = await waitlistService.updateEntry(req.params.id, req.body);
        sendSuccess(res, {
          statusCode: 200,
          data: entry,
          message: 'Waitlist entry updated successfully',
        });
      } catch (error) {
        next(error);
      }
    },

    async deleteEntry(req, res, next) {
      try {
        const result = await waitlistService.deleteEntry(req.params.id);
        sendSuccess(res, {
          statusCode: 200,
          data: result,
          message: 'Waitlist entry deleted successfully',
        });
      } catch (error) {
        next(error);
      }
    },
  };
}
