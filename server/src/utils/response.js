'use strict';

/**
 * Uniform JSON response helpers.
 */
const success = (res, data = null, message = 'Success', statusCode = 200) => {
  const body = { success: true, message };
  if (data !== null) body.data = data;
  return res.status(statusCode).json(body);
};

const created = (res, data, message = 'Created successfully') =>
  success(res, data, message, 201);

const error = (res, message = 'An error occurred', statusCode = 500) =>
  res.status(statusCode).json({ success: false, message });

const notFound = (res, message = 'Resource not found') =>
  error(res, message, 404);

const badRequest = (res, message = 'Invalid request') =>
  error(res, message, 400);

module.exports = { success, created, error, notFound, badRequest };
