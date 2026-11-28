'use strict';
const { badRequest } = require('../utils/response');

const ALLOWED_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

/**
 * Validate recipe payload for POST /api/recipes
 */
const validateCreateRecipe = (req, res, next) => {
  const errors = _validateRecipeBody(req.body);
  if (errors.length > 0) return badRequest(res, errors.join(' | '));
  next();
};

/**
 * Validate recipe payload for PUT /api/recipes/:id
 */
const validateUpdateRecipe = (req, res, next) => {
  const errors = _validateRecipeBody(req.body);
  if (errors.length > 0) return badRequest(res, errors.join(' | '));
  next();
};

function _validateRecipeBody(body) {
  const errors = [];
  const { recipe_name, category_id, ingredients, instructions } = body;

  // Required fields
  if (!recipe_name || typeof recipe_name !== 'string' || recipe_name.trim().length === 0)
    errors.push('recipe_name is required.');
  if (recipe_name && recipe_name.trim().length > 255)
    errors.push('recipe_name must be 255 characters or fewer.');

  if (category_id !== undefined && category_id !== null && category_id !== '') {
    const catId = parseInt(category_id, 10);
    if (!Number.isInteger(catId) || catId <= 0)
      errors.push('category_id must be a positive integer.');
  }

  // Optional numeric fields
  ['preparation_time', 'cooking_time', 'servings'].forEach((field) => {
    if (body[field] !== undefined && body[field] !== null && body[field] !== '') {
      const val = Number(body[field]);
      if (!Number.isFinite(val) || val < 0)
        errors.push(`${field} must be a non-negative number.`);
    }
  });

  // Difficulty
  if (body.difficulty && !ALLOWED_DIFFICULTIES.includes(body.difficulty))
    errors.push(`difficulty must be one of: ${ALLOWED_DIFFICULTIES.join(', ')}.`);

  // Ingredients array
  if (ingredients !== undefined) {
    if (!Array.isArray(ingredients))
      errors.push('ingredients must be an array.');
    else {
      ingredients.forEach((ing, i) => {
        if (!ing.ingredient_name || typeof ing.ingredient_name !== 'string' || ing.ingredient_name.trim().length === 0)
          errors.push(`ingredients[${i}].ingredient_name is required.`);
        if (ing.quantity !== undefined && ing.quantity !== null && ing.quantity !== '') {
          const qty = Number(ing.quantity);
          if (!Number.isFinite(qty) || qty < 0)
            errors.push(`ingredients[${i}].quantity must be a non-negative number.`);
        }
      });
    }
  }

  // Instructions array
  if (instructions !== undefined) {
    if (!Array.isArray(instructions))
      errors.push('instructions must be an array.');
    else {
      instructions.forEach((ins, i) => {
        if (!ins.instruction || typeof ins.instruction !== 'string' || ins.instruction.trim().length === 0)
          errors.push(`instructions[${i}].instruction is required.`);
      });
    }
  }

  return errors;
}

module.exports = { validateCreateRecipe, validateUpdateRecipe };
