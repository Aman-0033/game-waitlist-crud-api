export function sendSuccess(res, { statusCode = 200, data, message }) {
  return res.status(statusCode).json({
    success: true,
    data,
    message,
  });
}

export function sendError(res, { statusCode = 500, code, message, details }) {
  const error = {
    code,
    message,
  };
  if (Array.isArray(details) && details.length > 0) {
    error.details = details;
  }
  return res.status(statusCode).json({
    success: false,
    error,
  });
}
