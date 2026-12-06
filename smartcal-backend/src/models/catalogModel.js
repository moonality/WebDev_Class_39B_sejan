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
