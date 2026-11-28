'use strict';
const pool = require('../config/database');
const { success, created, error, notFound, badRequest } = require('../utils/response');

// Allowed sort columns (allowlist to prevent SQL injection)
const SORT_ALLOWLIST = {
  newest:  'r.created_at DESC',
  oldest:  'r.created_at ASC',
  name_az: 'r.recipe_name ASC',
  name_za: 'r.recipe_name DESC',
};

// ── GET /api/recipes ─────────────────────────────────────────
const getAllRecipes = async (req, res, next) => {
  try {
    const {
      search   = '',
      category = '',
      sort     = 'newest',
      page     = '1',
      limit    = '12',
    } = req.query;

    const pageNum  = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
    const offset   = (pageNum - 1) * limitNum;
    const orderBy  = SORT_ALLOWLIST[sort] || SORT_ALLOWLIST.newest;

    const params  = [];
    const filters = [];

    if (search.trim()) {
      params.push(`%${search.trim()}%`);
      filters.push(`r.recipe_name ILIKE $${params.length}`);
    }

    if (category.trim()) {
      const catId = parseInt(category.trim(), 10);
      if (Number.isInteger(catId) && catId > 0) {
        params.push(catId);
        filters.push(`r.category_id = $${params.length}`);
      }
    }

    const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';

    // Count query
    const countSql = `
      SELECT COUNT(*) AS total
      FROM recipes r
      ${whereClause}
    `;
    const countResult = await pool.query(countSql, params);
    const total = parseInt(countResult.rows[0].total, 10);

    // Data query
    params.push(limitNum, offset);
    const dataSql = `
      SELECT
        r.id,
        r.recipe_name,
        r.description,
        r.image_url,
        r.preparation_time,
        r.cooking_time,
        r.servings,
        r.difficulty,
        r.created_at,
        r.updated_at,
        c.id   AS category_id,
        c.name AS category_name
      FROM recipes r
      LEFT JOIN categories c ON r.category_id = c.id
      ${whereClause}
      ORDER BY ${orderBy}
      LIMIT $${params.length - 1}
      OFFSET $${params.length}
    `;
    const dataResult = await pool.query(dataSql, params);

    return success(res, {
      recipes: dataResult.rows,
      pagination: {
        total,
        page:      pageNum,
        limit:     limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/recipes/:id ─────────────────────────────────────
const getRecipeById = async (req, res, next) => {
  try {
    const id = req.validatedId;

    const recipeSql = `
      SELECT
        r.*,
        c.id   AS category_id,
        c.name AS category_name
      FROM recipes r
      LEFT JOIN categories c ON r.category_id = c.id
      WHERE r.id = $1
    `;
    const recipeResult = await pool.query(recipeSql, [id]);
    if (recipeResult.rows.length === 0) return notFound(res, 'Recipe not found');

    const ingredientsSql = `
      SELECT id, ingredient_name, quantity, unit
      FROM ingredients
      WHERE recipe_id = $1
      ORDER BY id
    `;
    const ingredientsResult = await pool.query(ingredientsSql, [id]);

    const instructionsSql = `
      SELECT id, step_number, instruction
      FROM instructions
      WHERE recipe_id = $1
      ORDER BY step_number
    `;
    const instructionsResult = await pool.query(instructionsSql, [id]);

    const recipe = {
      ...recipeResult.rows[0],
      ingredients:  ingredientsResult.rows,
      instructions: instructionsResult.rows,
    };

    return success(res, recipe);
  } catch (err) {
    next(err);
  }
};

// ── POST /api/recipes ────────────────────────────────────────
const createRecipe = async (req, res, next) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const {
      recipe_name,
      description    = null,
      image_url      = null,
      category_id    = null,
      preparation_time = null,
      cooking_time   = null,
      servings       = null,
      difficulty     = null,
      ingredients    = [],
      instructions   = [],
    } = req.body;

    const catId = category_id ? parseInt(category_id, 10) : null;

    // Verify category exists if provided
    if (catId) {
      const catCheck = await client.query('SELECT id FROM categories WHERE id = $1', [catId]);
      if (catCheck.rows.length === 0) {
        await client.query('ROLLBACK');
        return badRequest(res, 'Invalid category_id: category does not exist.');
      }
    }

    const insertRecipeSql = `
      INSERT INTO recipes
        (recipe_name, description, image_url, category_id,
         preparation_time, cooking_time, servings, difficulty)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *
    `;
    const recipeResult = await client.query(insertRecipeSql, [
      recipe_name.trim(),
      description,
      image_url,
      catId,
      preparation_time || null,
      cooking_time     || null,
      servings         || null,
      difficulty       || null,
    ]);
    const newRecipe = recipeResult.rows[0];

    // Insert ingredients
    for (const ing of ingredients) {
      await client.query(
        'INSERT INTO ingredients (recipe_id, ingredient_name, quantity, unit) VALUES ($1,$2,$3,$4)',
        [newRecipe.id, ing.ingredient_name.trim(), ing.quantity || null, ing.unit || null]
      );
    }

    // Insert instructions
    for (let i = 0; i < instructions.length; i++) {
      await client.query(
        'INSERT INTO instructions (recipe_id, step_number, instruction) VALUES ($1,$2,$3)',
        [newRecipe.id, i + 1, instructions[i].instruction.trim()]
      );
    }

    await client.query('COMMIT');
    return created(res, newRecipe, 'Recipe created successfully');
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
};

// ── PUT /api/recipes/:id ─────────────────────────────────────
const updateRecipe = async (req, res, next) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const id = req.validatedId;

    const existing = await client.query('SELECT id FROM recipes WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      await client.query('ROLLBACK');
      return notFound(res, 'Recipe not found');
    }

    const {
      recipe_name,
      description    = null,
      image_url      = null,
      category_id    = null,
      preparation_time = null,
      cooking_time   = null,
      servings       = null,
      difficulty     = null,
      ingredients    = [],
      instructions   = [],
    } = req.body;

    const catId = category_id ? parseInt(category_id, 10) : null;

    if (catId) {
      const catCheck = await client.query('SELECT id FROM categories WHERE id = $1', [catId]);
      if (catCheck.rows.length === 0) {
        await client.query('ROLLBACK');
        return badRequest(res, 'Invalid category_id: category does not exist.');
      }
    }

    const updateSql = `
      UPDATE recipes
      SET recipe_name = $1, description = $2, image_url = $3,
          category_id = $4, preparation_time = $5, cooking_time = $6,
          servings = $7, difficulty = $8, updated_at = CURRENT_TIMESTAMP
      WHERE id = $9
      RETURNING *
    `;
    const updateResult = await client.query(updateSql, [
      recipe_name.trim(),
      description,
      image_url,
      catId,
      preparation_time || null,
      cooking_time     || null,
      servings         || null,
      difficulty       || null,
      id,
    ]);

    // Replace ingredients
    await client.query('DELETE FROM ingredients WHERE recipe_id = $1', [id]);
    for (const ing of ingredients) {
      await client.query(
        'INSERT INTO ingredients (recipe_id, ingredient_name, quantity, unit) VALUES ($1,$2,$3,$4)',
        [id, ing.ingredient_name.trim(), ing.quantity || null, ing.unit || null]
      );
    }

    // Replace instructions
    await client.query('DELETE FROM instructions WHERE recipe_id = $1', [id]);
    for (let i = 0; i < instructions.length; i++) {
      await client.query(
        'INSERT INTO instructions (recipe_id, step_number, instruction) VALUES ($1,$2,$3)',
        [id, i + 1, instructions[i].instruction.trim()]
      );
    }

    await client.query('COMMIT');
    return success(res, updateResult.rows[0], 'Recipe updated successfully');
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
};

// ── DELETE /api/recipes/:id ──────────────────────────────────
const deleteRecipe = async (req, res, next) => {
  try {
    const id = req.validatedId;
    const result = await pool.query('DELETE FROM recipes WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) return notFound(res, 'Recipe not found');
    return success(res, { id }, 'Recipe deleted successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllRecipes, getRecipeById, createRecipe, updateRecipe, deleteRecipe };
