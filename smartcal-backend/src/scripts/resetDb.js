import pool from "../config/db.js";

try {
  await pool.query(
    `DROP TABLE IF EXISTS usage_log, recipe_saved, recipe_ingredients, recipes,
inventory_items, catalog, users CASCADE`,
  );
  console.log("All tables dropped. Restart the server to create and seed them again.");
} finally {
  await pool.end();
}
