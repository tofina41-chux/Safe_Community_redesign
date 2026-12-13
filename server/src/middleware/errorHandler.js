import env from '../config/env.js';

export function notFound(req, res, next) {
  const error = new Error(
    `Route not found: ${req.method} ${req.originalUrl}`
  );

  error.statusCode = 404;
  next(error);
}

// Central error handler
export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  // Handle malformed JSON requests
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    err.statusCode = 400;
    err.message = 'Invalid JSON request body';
  }

  const requestedStatus = Number(err.statusCode || err.status);

  const statusCode =
    Number.isInteger(requestedStatus) &&
    requestedStatus >= 400 &&
    requestedStatus <= 599
      ? requestedStatus
      : 500;

  const isServerError = statusCode >= 500;

  if (isServerError) {
    console.error('[API ERROR]', err);
  }

  res.status(statusCode).json({
    status: 'error',
    message:
      isServerError && env.nodeEnv === 'production'
        ? 'Internal server error'
        : err.message || 'Something went wrong',
    ...(err.code ? { code: err.code } : {}),
    ...(env.nodeEnv !== 'production' && isServerError
      ? { stack: err.stack }
      : {}),
  });
}