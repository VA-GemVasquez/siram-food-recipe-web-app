'use strict';
const express = require('express');
const router  = express.Router();
const { validateId } = require('../middleware/validateRequest');
const { validateCreateCategory, validateUpdateCategory } = require('../validators/categoryValidator');
const ctrl = require('../controllers/categoryController');

router.get('/',       ctrl.getAllCategories);
router.post('/',      validateCreateCategory, ctrl.createCategory);
router.put('/:id',    validateId, validateUpdateCategory, ctrl.updateCategory);
router.delete('/:id', validateId, ctrl.deleteCategory);

module.exports = router;
