'use strict';
const { badRequest } = require('../utils/response');

const validateCreateCategory = (req, res, next) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string' || name.trim().length === 0)
    return badRequest(res, 'Category name is required.');
  if (name.trim().length > 100)
    return badRequest(res, 'Category name must be 100 characters or fewer.');
  next();
};

const validateUpdateCategory = (req, res, next) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string' || name.trim().length === 0)
    return badRequest(res, 'Category name is required.');
  if (name.trim().length > 100)
    return badRequest(res, 'Category name must be 100 characters or fewer.');
  next();
};

module.exports = { validateCreateCategory, validateUpdateCategory };
