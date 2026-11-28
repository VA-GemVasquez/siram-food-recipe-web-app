'use strict';
const { error } = require('../utils/response');

/**
 * Global error handler – must be the LAST middleware added to Express.
 */
const errorHandler = (err, req, res, next) => {
  console.error(`[${new Date().toISOString()}] Error:`, err.stack || err.message);

  if (res.headersSent) return next(err);

  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production'
      ? 'An internal server error occurred'
      : err.message || 'An internal server error occurred';

  return error(res, message, statusCode);
};

module.exports = errorHandler;
