'use strict';
const pool = require('../config/database');
const { success, created, error, notFound, badRequest } = require('../utils/response');

// ── GET /api/categories ───────────────────────────────────────
const getAllCategories = async (req, res, next) => {
  try {
    const sql = `
      SELECT c.*, COUNT(r.id)::int AS recipe_count
      FROM categories c
      LEFT JOIN recipes r ON r.category_id = c.id
      GROUP BY c.id
      ORDER BY c.name
    `;
    const result = await pool.query(sql);
    return success(res, result.rows);
  } catch (err) {
    next(err);
  }
};

// ── POST /api/categories ──────────────────────────────────────
const createCategory = async (req, res, next) => {
  try {
    const { name, description = null } = req.body;
    const sql = `
      INSERT INTO categories (name, description)
      VALUES ($1, $2)
      RETURNING *
    `;
    const result = await pool.query(sql, [name.trim(), description]);
    return created(res, result.rows[0], 'Category created successfully');
  } catch (err) {
    if (err.code === '23505') {
      return badRequest(res, 'A category with that name already exists.');
    }
    next(err);
  }
};

// ── PUT /api/categories/:id ───────────────────────────────────
const updateCategory = async (req, res, next) => {
  try {
    const id = req.validatedId;
    const { name, description = null } = req.body;

    const sql = `
      UPDATE categories
      SET name = $1, description = $2
      WHERE id = $3
      RETURNING *
    `;
    const result = await pool.query(sql, [name.trim(), description, id]);
    if (result.rowCount === 0) return notFound(res, 'Category not found');
    return success(res, result.rows[0], 'Category updated successfully');
  } catch (err) {
    if (err.code === '23505') {
      return badRequest(res, 'A category with that name already exists.');
    }
    next(err);
  }
};

// ── DELETE /api/categories/:id ────────────────────────────────
const deleteCategory = async (req, res, next) => {
  try {
    const id = req.validatedId;

    const usageCheck = await pool.query(
      'SELECT COUNT(*)::int AS count FROM recipes WHERE category_id = $1',
      [id]
    );
    if (usageCheck.rows[0].count > 0) {
      return badRequest(
        res,
        'Cannot delete category: it is used by one or more recipes.'
      );
    }

    const result = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) return notFound(res, 'Category not found');
    return success(res, { id }, 'Category deleted successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllCategories, createCategory, updateCategory, deleteCategory };
