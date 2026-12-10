import pool from "./db.js";
import { catalogData } from "../data/catalogData.js";
import { recipeData } from "../data/recipeData.js";

export async function seedCatalog() {
  const { rows } = await pool.query("SELECT COUNT(*)::int AS count FROM catalog");
  if (rows[0].count > 0) return;

  for (const c of catalogData) {
    await pool.query(
      `INSERT INTO catalog
(name, category, default_unit, grams_per_unit, avg_cost_per_unit, co2e_per_kg,
 shelf_pantry, shelf_fridge, shelf_freezer)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        c.name, c.category, c.unit, c.grams, c.cost, c.co2e,
        c.shelf.pantry, c.shelf.fridge, c.shelf.freezer,
      ],
    );
  }
  console.log(`Seeded ${catalogData.length} catalog items`);
}

export async function seedRecipes() {
  const { rows } = await pool.query("SELECT COUNT(*)::int AS count FROM recipes");
  if (rows[0].count > 0) return;

  for (const r of recipeData) {
    const inserted = await pool.query(
      `INSERT INTO recipes (title, instructions, prep_time_mins, calories, macros, diet_tags)
VALUES ($1,$2,$3,$4,$5,$6) RETURNING id`,
      [r.title, r.steps, r.prepMins, r.calories, JSON.stringify(r.macros), r.tags],
    );
    for (const ing of r.ingredients) {
      await pool.query(
        `INSERT INTO recipe_ingredients (recipe_id, catalog_id, required_quantity, unit)
SELECT $1, c.id, $3, c.default_unit FROM catalog c WHERE c.name = $2`,
        [inserted.rows[0].id, ing.name, ing.qty],
      );
    }
  }
  console.log(`Seeded ${recipeData.length} recipes`);
}
