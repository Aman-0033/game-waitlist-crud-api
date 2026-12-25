import { sendError } from '../utils/response.js';

export function notFoundHandler(_req, res) {
  return sendError(res, {
    statusCode: 404,
    code: 'NOT_FOUND',
    message: 'The requested resource was not found.',
  });
}
