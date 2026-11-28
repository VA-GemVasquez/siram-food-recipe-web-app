'use strict';
const express = require('express');
const router  = express.Router();
const { validateId } = require('../middleware/validateRequest');
const { validateCreateRecipe, validateUpdateRecipe } = require('../validators/recipeValidator');
const ctrl = require('../controllers/recipeController');

router.get('/',        ctrl.getAllRecipes);
router.get('/:id',     validateId, ctrl.getRecipeById);
router.post('/',       validateCreateRecipe, ctrl.createRecipe);
router.put('/:id',     validateId, validateUpdateRecipe, ctrl.updateRecipe);
router.delete('/:id',  validateId, ctrl.deleteRecipe);

module.exports = router;
