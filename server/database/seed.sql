-- ============================================================
-- SIRAM RECIPE COLLECTION – SEED DATA
-- Run AFTER schema.sql
-- ============================================================

-- ── Categories ───────────────────────────────────────────────
INSERT INTO categories (name, description) VALUES
  ('Bicolano',      'Traditional dishes from the Bicol region, known for coconut milk and chili.'),
  ('Filipino',      'Classic Filipino comfort food and traditional home-cooked meals.'),
  ('Breakfast',     'Morning meals and all-day breakfast favorites.'),
  ('Soup & Stew',   'Hearty soups, nilaga, sinigang, and comforting stews.'),
  ('Seafood',       'Fresh fish, shellfish, and other ocean delicacies.'),
  ('Meat',          'Pork, chicken, beef, and other meat-based dishes.'),
  ('Vegetable',     'Plant-based and vegetable-forward dishes.'),
  ('Snacks & Merienda', 'Filipino afternoon snacks and light bites.'),
  ('Desserts',      'Sweet endings and kakanin.')
ON CONFLICT (name) DO NOTHING;

-- ── Helper: get category id ───────────────────────────────────
-- We use a subquery so this works regardless of auto-increment values.

-- ── Recipes ──────────────────────────────────────────────────
INSERT INTO recipes (category_id, recipe_name, description, image_url, preparation_time, cooking_time, servings, difficulty)
VALUES
  (
    (SELECT id FROM categories WHERE name = 'Bicolano'),
    'Bicol Express',
    'A spicy and savory Bicolano dish made with pork, shrimp paste, coconut milk, and lots of red and green chilies. This iconic dish is a must-try for anyone who loves bold flavors.',
    'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800',
    20, 45, 6, 'Medium'
  ),
  (
    (SELECT id FROM categories WHERE name = 'Bicolano'),
    'Laing',
    'Dried taro leaves slow-cooked in rich coconut milk with pork and chili. A Bicolano classic that is creamy, spicy, and deeply flavorful.',
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800',
    15, 60, 6, 'Medium'
  ),
  (
    (SELECT id FROM categories WHERE name = 'Filipino'),
    'Adobo',
    'The unofficial national dish of the Philippines. Chicken or pork braised in vinegar, soy sauce, garlic, and bay leaves until tender and flavorful.',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
    15, 40, 4, 'Easy'
  ),
  (
    (SELECT id FROM categories WHERE name = 'Soup & Stew'),
    'Sinigang na Baboy',
    'A sour tamarind-based soup with pork ribs and fresh vegetables. Sour, savory, and deeply comforting — a Filipino household staple.',
    'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800',
    20, 60, 6, 'Easy'
  ),
  (
    (SELECT id FROM categories WHERE name = 'Filipino'),
    'Kare-Kare',
    'A rich and hearty peanut-based stew with oxtail and vegetables, traditionally served with shrimp paste (bagoong). A special-occasion Filipino classic.',
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800',
    30, 120, 8, 'Hard'
  ),
  (
    (SELECT id FROM categories WHERE name = 'Seafood'),
    'Sinanglay na Tilapia',
    'Tilapia stuffed with tomatoes, onions, and ginger, wrapped in pechay leaves, and simmered in coconut milk. A healthy and flavorful Bicolano-style fish dish.',
    'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800',
    25, 35, 4, 'Medium'
  );

-- ── Ingredients ──────────────────────────────────────────────
-- Bicol Express (recipe 1)
INSERT INTO ingredients (recipe_id, ingredient_name, quantity, unit)
SELECT r.id, ing.name, ing.qty, ing.unit
FROM recipes r,
     (VALUES
       ('Pork belly',           500,  'grams'),
       ('Coconut milk',         400,  'ml'),
       ('Shrimp paste (bagoong)', 3,  'tablespoons'),
       ('Red chili (siling labuyo)', 15, 'pieces'),
       ('Green chili',          10,   'pieces'),
       ('Garlic, minced',       6,    'cloves'),
       ('Onion, sliced',        1,    'medium'),
       ('Cooking oil',          2,    'tablespoons'),
       ('Salt',                 1,    'teaspoon'),
       ('Water',                250,  'ml')
     ) AS ing(name, qty, unit)
WHERE r.recipe_name = 'Bicol Express';

-- Laing (recipe 2)
INSERT INTO ingredients (recipe_id, ingredient_name, quantity, unit)
SELECT r.id, ing.name, ing.qty, ing.unit
FROM recipes r,
     (VALUES
       ('Dried taro leaves',    200,  'grams'),
       ('Coconut milk',         800,  'ml'),
       ('Pork belly',           250,  'grams'),
       ('Shrimp paste',         2,    'tablespoons'),
       ('Red chili',            8,    'pieces'),
       ('Garlic',               5,    'cloves'),
       ('Ginger, sliced',       1,    'thumb-sized piece'),
       ('Salt',                 1,    'teaspoon')
     ) AS ing(name, qty, unit)
WHERE r.recipe_name = 'Laing';

-- Adobo (recipe 3)
INSERT INTO ingredients (recipe_id, ingredient_name, quantity, unit)
SELECT r.id, ing.name, ing.qty, ing.unit
FROM recipes r,
     (VALUES
       ('Chicken, cut into pieces', 1,  'kilo'),
       ('Soy sauce',               0.5, 'cup'),
       ('White vinegar',           0.5, 'cup'),
       ('Garlic, crushed',         8,   'cloves'),
       ('Bay leaves',              4,   'pieces'),
       ('Black pepper',            1,   'teaspoon'),
       ('Cooking oil',             2,   'tablespoons'),
       ('Water',                   0.5, 'cup'),
       ('Sugar (optional)',        1,   'teaspoon')
     ) AS ing(name, qty, unit)
WHERE r.recipe_name = 'Adobo';

-- Sinigang na Baboy (recipe 4)
INSERT INTO ingredients (recipe_id, ingredient_name, quantity, unit)
SELECT r.id, ing.name, ing.qty, ing.unit
FROM recipes r,
     (VALUES
       ('Pork ribs',         750,  'grams'),
       ('Tamarind mix',      1,    'pack (40g)'),
       ('Water',             2,    'liters'),
       ('Tomatoes',          3,    'medium'),
       ('Onion',             1,    'medium'),
       ('Radish, sliced',    1,    'medium'),
       ('Sitaw (string beans)', 1, 'bundle'),
       ('Kangkong (water spinach)', 1, 'bundle'),
       ('Eggplant',          2,    'medium'),
       ('Fish sauce',        2,    'tablespoons'),
       ('Salt',              1,    'teaspoon')
     ) AS ing(name, qty, unit)
WHERE r.recipe_name = 'Sinigang na Baboy';

-- Kare-Kare (recipe 5)
INSERT INTO ingredients (recipe_id, ingredient_name, quantity, unit)
SELECT r.id, ing.name, ing.qty, ing.unit
FROM recipes r,
     (VALUES
       ('Oxtail',            1,    'kilo'),
       ('Peanut butter',     1,    'cup'),
       ('Ground peanuts',    0.5,  'cup'),
       ('Banana blossom',    1,    'medium'),
       ('Eggplant',          2,    'medium'),
       ('String beans',      1,    'bundle'),
       ('Pechay',            1,    'bundle'),
       ('Annatto (atsuete)', 2,    'tablespoons'),
       ('Onion',             1,    'large'),
       ('Garlic',            6,    'cloves'),
       ('Fish sauce',        2,    'tablespoons'),
       ('Water',             2,    'liters'),
       ('Toasted rice flour', 2,   'tablespoons'),
       ('Salt',              1,    'teaspoon'),
       ('Shrimp paste for serving', 4, 'tablespoons')
     ) AS ing(name, qty, unit)
WHERE r.recipe_name = 'Kare-Kare';

-- Sinanglay na Tilapia (recipe 6)
INSERT INTO ingredients (recipe_id, ingredient_name, quantity, unit)
SELECT r.id, ing.name, ing.qty, ing.unit
FROM recipes r,
     (VALUES
       ('Tilapia, whole cleaned', 2, 'pieces'),
       ('Coconut milk',       400,  'ml'),
       ('Pechay or gabi leaves', 8, 'leaves'),
       ('Tomatoes, diced',    3,    'medium'),
       ('Onion, diced',       1,    'large'),
       ('Ginger, julienned',  1,    'thumb'),
       ('Garlic, minced',     4,    'cloves'),
       ('Red chili',          3,    'pieces'),
       ('Salt',               1,    'teaspoon'),
       ('Fish sauce',         1,    'tablespoon'),
       ('Lemongrass',         2,    'stalks')
     ) AS ing(name, qty, unit)
WHERE r.recipe_name = 'Sinanglay na Tilapia';

-- ── Instructions ─────────────────────────────────────────────
-- Bicol Express
INSERT INTO instructions (recipe_id, step_number, instruction)
SELECT r.id, s.step, s.instruction
FROM recipes r,
     (VALUES
       (1, 'Cut pork belly into bite-sized cubes. Set aside.'),
       (2, 'Heat oil in a large pan over medium heat. Sauté garlic and onion until fragrant and translucent.'),
       (3, 'Add the pork and cook until browned on all sides, about 7–8 minutes.'),
       (4, 'Stir in the shrimp paste and mix well with the pork.'),
       (5, 'Pour in the coconut milk and water. Bring to a boil, then reduce heat and simmer for 20 minutes.'),
       (6, 'Add the red and green chilies. Continue simmering for another 15–20 minutes until the sauce thickens and the pork is tender.'),
       (7, 'Season with salt to taste. Serve hot with steamed white rice.')
     ) AS s(step, instruction)
WHERE r.recipe_name = 'Bicol Express';

-- Laing
INSERT INTO instructions (recipe_id, step_number, instruction)
SELECT r.id, s.step, s.instruction
FROM recipes r,
     (VALUES
       (1, 'Do NOT wash the dried taro leaves — moisture makes them itchy. Set aside.'),
       (2, 'In a wide pan or wok, combine coconut milk, garlic, ginger, and shrimp paste. Bring to a simmer over medium heat.'),
       (3, 'Add the pork belly pieces. Cook for 10 minutes.'),
       (4, 'Add the dried taro leaves on top. Do not stir yet. Let them steam for 10 minutes.'),
       (5, 'Gently fold the leaves into the coconut milk mixture. Add the chilies.'),
       (6, 'Continue cooking on low heat for 30–40 minutes, stirring occasionally, until the leaves are fully tender and the sauce is thick and oily.'),
       (7, 'Season with salt if needed. Serve with steamed rice.')
     ) AS s(step, instruction)
WHERE r.recipe_name = 'Laing';

-- Adobo
INSERT INTO instructions (recipe_id, step_number, instruction)
SELECT r.id, s.step, s.instruction
FROM recipes r,
     (VALUES
       (1, 'Marinate chicken in soy sauce, vinegar, garlic, and black pepper for at least 30 minutes (or overnight in the refrigerator).'),
       (2, 'Heat oil in a heavy pan over medium-high heat. Remove chicken from marinade (reserve marinade) and brown the chicken pieces on all sides.'),
       (3, 'Pour the reserved marinade over the chicken. Add water and bay leaves.'),
       (4, 'Bring to a boil, then reduce heat to low. Cover and simmer for 25–30 minutes until chicken is cooked through and tender.'),
       (5, 'Remove the lid and increase heat to medium. Cook until the sauce reduces and coats the chicken, about 10 minutes.'),
       (6, 'Adjust seasoning. For a slightly sweet adobo, add the optional sugar. Serve with steamed rice.')
     ) AS s(step, instruction)
WHERE r.recipe_name = 'Adobo';

-- Sinigang na Baboy
INSERT INTO instructions (recipe_id, step_number, instruction)
SELECT r.id, s.step, s.instruction
FROM recipes r,
     (VALUES
       (1, 'In a large pot, combine pork ribs, tomatoes, and onion. Cover with 2 liters of water and bring to a boil.'),
       (2, 'Skim off any foam or impurities from the surface. Reduce heat to medium and simmer for 40–45 minutes until pork is tender.'),
       (3, 'Add the tamarind mix (or fresh tamarind juice) and stir well.'),
       (4, 'Add the radish and eggplant. Cook for 5 minutes.'),
       (5, 'Add string beans (sitaw) and cook for another 3–4 minutes.'),
       (6, 'Season with fish sauce and salt to taste.'),
       (7, 'Add kangkong leaves last and cook for 1 minute. Turn off heat immediately to keep them bright green.'),
       (8, 'Serve piping hot with steamed rice and fish sauce on the side.')
     ) AS s(step, instruction)
WHERE r.recipe_name = 'Sinigang na Baboy';

-- Kare-Kare
INSERT INTO instructions (recipe_id, step_number, instruction)
SELECT r.id, s.step, s.instruction
FROM recipes r,
     (VALUES
       (1, 'Boil the oxtail in a large pot with water for about 1.5–2 hours until very tender, skimming foam periodically. Reserve the broth.'),
       (2, 'Blanch the vegetables (eggplant, banana blossom, string beans, pechay) separately in boiling water. Set aside.'),
       (3, 'In a separate pan, sauté garlic and onion in oil with annatto until fragrant and orange-colored.'),
       (4, 'Transfer the sautéed aromatics to the pot with the oxtail and broth.'),
       (5, 'Stir in the peanut butter and ground peanuts. Mix well until fully incorporated.'),
       (6, 'Add the toasted rice flour to thicken the sauce. Stir constantly to avoid lumps.'),
       (7, 'Season with fish sauce and salt. Simmer for 10–15 minutes on low heat.'),
       (8, 'Add the blanched vegetables and gently mix. Simmer for another 5 minutes.'),
       (9, 'Serve in a large bowl with shrimp paste (bagoong alamang) on the side.')
     ) AS s(step, instruction)
WHERE r.recipe_name = 'Kare-Kare';

-- Sinanglay na Tilapia
INSERT INTO instructions (recipe_id, step_number, instruction)
SELECT r.id, s.step, s.instruction
FROM recipes r,
     (VALUES
       (1, 'Score the tilapia with 3 diagonal cuts on each side. Season with salt inside and out.'),
       (2, 'Mix diced tomatoes, onion, ginger, garlic, and chili. Stuff this mixture inside the cavity of each fish.'),
       (3, 'Wrap each stuffed tilapia with pechay or gabi leaves, securing with toothpicks or lemongrass stalks if needed.'),
       (4, 'Place the wrapped tilapia in a wide pan. Pour coconut milk over them.'),
       (5, 'Add the lemongrass stalks and remaining aromatics into the pan.'),
       (6, 'Bring to a boil, then reduce heat. Cover and simmer for 20–25 minutes, basting occasionally with the coconut milk.'),
       (7, 'Season with fish sauce and salt. Simmer uncovered for 5 more minutes until the sauce thickens slightly.'),
       (8, 'Carefully transfer to a serving plate. Spoon sauce over top and serve with steamed rice.')
     ) AS s(step, instruction)
WHERE r.recipe_name = 'Sinanglay na Tilapia';
