import pool from "../config/db.js";

export async function createCatalogTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS catalog (
id SERIAL PRIMARY KEY,
name VARCHAR(100) UNIQUE NOT NULL,
category VARCHAR(50) NOT NULL,
default_unit VARCHAR(20) NOT NULL,
grams_per_unit NUMERIC NOT NULL,
avg_cost_per_unit NUMERIC NOT NULL,
co2e_per_kg NUMERIC NOT NULL,
shelf_pantry INT NOT NULL,
shelf_fridge INT NOT NULL,
shelf_freezer INT NOT NULL
)
`);
}

export async function listCatalog(search) {
  const result = await pool.query(
    `SELECT id, name, category, default_unit,
shelf_pantry, shelf_fridge, shelf_freezer
FROM catalog
WHERE ($1::text IS NULL OR name ILIKE '%' || $1 || '%')
ORDER BY name`,
    [search || null],
  );
  return result.rows;
}

export async function createIngredient(d) {
  const result = await pool.query(
    `INSERT INTO catalog (name, category, default_unit, grams_per_unit, avg_cost_per_unit,
co2e_per_kg, shelf_pantry, shelf_fridge, shelf_freezer)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
RETURNING id, name, category, default_unit, shelf_pantry, shelf_fridge, shelf_freezer`,
    [d.name, d.category, d.default_unit, d.grams_per_unit, d.avg_cost_per_unit,
     d.co2e_per_kg, d.shelf_pantry, d.shelf_fridge, d.shelf_freezer],
  );
  return result.rows[0];
}

export async function deleteIngredient(id) {
  const result = await pool.query("DELETE FROM catalog WHERE id = $1", [id]);
  return result.rowCount > 0;
}
