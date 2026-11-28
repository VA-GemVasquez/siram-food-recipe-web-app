-- ============================================================
-- SIRAM RECIPE COLLECTION – DATABASE SCHEMA
-- Run this in the Supabase SQL Editor BEFORE seed.sql
-- ============================================================

-- ── Categories ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categories (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Recipes ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS recipes (
  id               SERIAL PRIMARY KEY,
  category_id      INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  recipe_name      VARCHAR(255) NOT NULL,
  description      TEXT,
  image_url        TEXT,
  preparation_time INTEGER,
  cooking_time     INTEGER,
  servings         INTEGER,
  difficulty       VARCHAR(50),
  created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Ingredients ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ingredients (
  id              SERIAL PRIMARY KEY,
  recipe_id       INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient_name VARCHAR(255) NOT NULL,
  quantity        NUMERIC(10, 3),
  unit            VARCHAR(100),
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Instructions ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS instructions (
  id          SERIAL PRIMARY KEY,
  recipe_id   INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  step_number INTEGER NOT NULL,
  instruction TEXT NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Indexes ──────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_recipes_category_id  ON recipes (category_id);
CREATE INDEX IF NOT EXISTS idx_recipes_recipe_name  ON recipes USING gin(to_tsvector('english', recipe_name));
CREATE INDEX IF NOT EXISTS idx_recipes_created_at   ON recipes (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ingredients_recipe_id ON ingredients (recipe_id);
CREATE INDEX IF NOT EXISTS idx_instructions_recipe_id ON instructions (recipe_id);
CREATE INDEX IF NOT EXISTS idx_instructions_step     ON instructions (recipe_id, step_number);

-- ── Auto-update updated_at ───────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_recipes_updated_at ON recipes;
CREATE TRIGGER update_recipes_updated_at
  BEFORE UPDATE ON recipes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
