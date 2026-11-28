'use strict';
const { badRequest } = require('../utils/response');

/**
 * Validates that a route :id parameter is a positive integer.
 */
const validateId = (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isInteger(id) || id <= 0) {
    return badRequest(res, 'Invalid ID: must be a positive integer');
  }
  req.validatedId = id;
  next();
};

module.exports = { validateId };
