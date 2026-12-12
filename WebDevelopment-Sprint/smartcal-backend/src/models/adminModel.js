import pool from "../config/db.js";

export async function listUsers(role) {
  const result = await pool.query(
    `SELECT u.id, u.name, u.email, u.role, u.dietary_flags,
u.created_at,
COUNT(i.id) FILTER (WHERE i.status = 'active')::int AS active_items
FROM users u
LEFT JOIN inventory_items i ON i.user_id = u.id
WHERE ($1::text IS NULL OR u.role = $1)
GROUP BY u.id
ORDER BY u.created_at DESC`,
    [role ?? null],
  );
  return result.rows;
}

export async function setUserRole(id, role) {
  const result = await pool.query(
    `UPDATE users SET role = $2
WHERE id = $1
RETURNING id, name, email, role, dietary_flags, created_at`,
    [id, role],
  );
  return result.rows[0];
}

export async function getAdminStats() {
  const result = await pool.query(`
SELECT
(SELECT COUNT(*)::int FROM users) AS users,
(SELECT COUNT(*)::int FROM users WHERE role = 'admin') AS admins,
(SELECT COUNT(*)::int FROM inventory_items WHERE status = 'active') AS active_items,
(SELECT COUNT(*)::int FROM inventory_items
 WHERE status = 'active' AND expiration_date <= CURRENT_DATE + 3) AS expiring_items,
(SELECT COUNT(*)::int FROM usage_log WHERE action = 'discarded') AS discarded_entries,
(SELECT COUNT(*)::int FROM usage_log WHERE action = 'consumed') AS consumed_entries,
COALESCE((
 SELECT SUM(u.quantity * c.grams_per_unit) / 1000
 FROM usage_log u JOIN catalog c ON c.id = u.catalog_id
 WHERE u.action = 'consumed'
), 0)::float AS rescued_kg,
COALESCE((
 SELECT SUM(u.quantity * c.avg_cost_per_unit)
 FROM usage_log u JOIN catalog c ON c.id = u.catalog_id
 WHERE u.action = 'consumed'
), 0)::float AS money_saved,
COALESCE((
 SELECT SUM(u.quantity * c.grams_per_unit / 1000 * c.co2e_per_kg)
 FROM usage_log u JOIN catalog c ON c.id = u.catalog_id
 WHERE u.action = 'consumed'
), 0)::float AS co2e_avoided_kg
`);
  return result.rows[0];
}

export async function listAdminCatalog() {
  const result = await pool.query(
    `SELECT id, name, category, default_unit,
shelf_pantry, shelf_fridge, shelf_freezer
FROM catalog
ORDER BY name`,
  );
  return result.rows;
}

export async function updateCatalogShelfLife(id, data) {
  const result = await pool.query(
    `UPDATE catalog SET
shelf_pantry = COALESCE($2::int, shelf_pantry),
shelf_fridge = COALESCE($3::int, shelf_fridge),
shelf_freezer = COALESCE($4::int, shelf_freezer)
WHERE id = $1
RETURNING id, name, category, default_unit,
shelf_pantry, shelf_fridge, shelf_freezer`,
    [
      id,
      data.shelf_pantry ?? null,
      data.shelf_fridge ?? null,
      data.shelf_freezer ?? null,
    ],
  );
  return result.rows[0];
}
