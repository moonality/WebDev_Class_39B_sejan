import pool from "../config/db.js";

export async function createRecipeTables() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS recipes (
id SERIAL PRIMARY KEY,
title VARCHAR(150) NOT NULL,
instructions TEXT[] NOT NULL,
prep_time_mins INT NOT NULL,
calories INT NOT NULL,
macros JSONB NOT NULL DEFAULT '{}',
diet_tags TEXT[] NOT NULL DEFAULT '{}'
)
`);
  await pool.query(`
CREATE TABLE IF NOT EXISTS recipe_ingredients (
recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
catalog_id INT NOT NULL REFERENCES catalog(id),
required_quantity NUMERIC NOT NULL,
unit VARCHAR(20) NOT NULL,
PRIMARY KEY (recipe_id, catalog_id)
)
`);
  await pool.query(`
CREATE TABLE IF NOT EXISTS recipe_saved (
id SERIAL PRIMARY KEY,
user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
rating INT CHECK (rating BETWEEN 1 AND 5),
saved_at TIMESTAMP NOT NULL DEFAULT NOW(),
UNIQUE (user_id, recipe_id)
)
`);
}

const RECIPE_SELECT = `
SELECT r.id, r.title, r.instructions, r.prep_time_mins, r.calories, r.macros, r.diet_tags,
json_agg(json_build_object(
'catalog_id', ri.catalog_id,
'name', c.name,
'required_quantity', ri.required_quantity::float,
'unit', ri.unit
) ORDER BY c.name) AS ingredients
FROM recipes r
JOIN recipe_ingredients ri ON ri.recipe_id = r.id
JOIN catalog c ON c.id = ri.catalog_id`;

export async function listRecipes() {
  const result = await pool.query(`${RECIPE_SELECT} GROUP BY r.id ORDER BY r.id`);
  return result.rows;
}

export async function findRecipe(id) {
  const result = await pool.query(`${RECIPE_SELECT} WHERE r.id = $1 GROUP BY r.id`, [id]);
  return result.rows[0];
}

export async function saveRecipe(userId, recipeId, rating) {
  const result = await pool.query(
    `INSERT INTO recipe_saved (user_id, recipe_id, rating)
VALUES ($1, $2, $3)
ON CONFLICT (user_id, recipe_id) DO UPDATE SET rating = COALESCE(EXCLUDED.rating, recipe_saved.rating)
RETURNING id, recipe_id, rating, saved_at`,
    [userId, recipeId, rating ?? null],
  );
  return result.rows[0];
}

export async function unsaveRecipe(userId, recipeId) {
  const result = await pool.query(
    "DELETE FROM recipe_saved WHERE user_id = $1 AND recipe_id = $2",
    [userId, recipeId],
  );
  return result.rowCount > 0;
}

export async function listSaved(userId) {
  const result = await pool.query(
    `SELECT r.id, r.title, r.prep_time_mins, r.calories, s.rating, s.saved_at
FROM recipe_saved s
JOIN recipes r ON r.id = s.recipe_id
WHERE s.user_id = $1
ORDER BY s.saved_at DESC`,
    [userId],
  );
  return result.rows;
}
