import pool from "../config/db.js";
import { AppError } from "../utils/AppError.js";

export async function createInventoryTables() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS inventory_items (
id SERIAL PRIMARY KEY,
user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
catalog_id INT NOT NULL REFERENCES catalog(id),
custom_label VARCHAR(100),
quantity NUMERIC NOT NULL CHECK (quantity >= 0),
unit VARCHAR(20) NOT NULL,
storage_location VARCHAR(20) NOT NULL
CHECK (storage_location IN ('pantry', 'fridge', 'freezer', 'countertop')),
purchase_date DATE NOT NULL DEFAULT CURRENT_DATE,
expiration_date DATE NOT NULL,
status VARCHAR(20) NOT NULL DEFAULT 'active'
CHECK (status IN ('active', 'consumed', 'discarded'))
)
`);
  await pool.query(`
CREATE TABLE IF NOT EXISTS usage_log (
id SERIAL PRIMARY KEY,
user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
catalog_id INT NOT NULL REFERENCES catalog(id),
quantity NUMERIC NOT NULL,
action VARCHAR(20) NOT NULL CHECK (action IN ('consumed', 'discarded')),
was_near_expiry BOOLEAN NOT NULL,
logged_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

const ITEM_SELECT = `
SELECT i.id, i.catalog_id, c.name, c.category,
COALESCE(i.custom_label, c.name) AS label,
i.quantity::float AS quantity, i.unit, i.storage_location,
to_char(i.purchase_date, 'YYYY-MM-DD') AS purchase_date,
to_char(i.expiration_date, 'YYYY-MM-DD') AS expiration_date,
i.status,
(i.expiration_date - CURRENT_DATE) AS days_left
FROM inventory_items i
JOIN catalog c ON c.id = i.catalog_id`;

export async function listItems(userId, { status = "active", storage, maxDays } = {}) {
  const result = await pool.query(
    `${ITEM_SELECT}
WHERE i.user_id = $1
AND i.status = $2
AND ($3::text IS NULL OR i.storage_location = $3)
AND ($4::int IS NULL OR (i.expiration_date - CURRENT_DATE) <= $4)
ORDER BY i.expiration_date, c.name`,
    [userId, status, storage ?? null, maxDays ?? null],
  );
  return result.rows;
}

export async function findItem(userId, id) {
  const result = await pool.query(`${ITEM_SELECT} WHERE i.user_id = $1 AND i.id = $2`, [
    userId,
    id,
  ]);
  return result.rows[0];
}

// Expiration defaults to purchase date + the catalog shelf life for the storage zone.
export async function createItem(userId, data, db = pool) {
  const result = await db.query(
    `INSERT INTO inventory_items
(user_id, catalog_id, custom_label, quantity, unit, storage_location, purchase_date, expiration_date)
SELECT $1, c.id, $2::text, $3::numeric, c.default_unit, $4::text,
COALESCE($5::date, CURRENT_DATE),
COALESCE(
$6::date,
COALESCE($5::date, CURRENT_DATE) + (CASE $4::text
WHEN 'fridge' THEN c.shelf_fridge
WHEN 'freezer' THEN c.shelf_freezer
ELSE c.shelf_pantry END)
)
FROM catalog c
WHERE ($7::int IS NOT NULL AND c.id = $7::int)
OR ($8::text IS NOT NULL AND lower(c.name) = lower($8::text))
LIMIT 1
RETURNING id`,
    [
      userId,
      data.customLabel?.trim() || null,
      data.quantity,
      data.storageLocation,
      data.purchaseDate ?? null,
      data.expirationDate ?? null,
      data.catalogId ?? null,
      data.name?.trim() ?? null,
    ],
  );
  return result.rows[0]?.id;
}

export async function updateItem(userId, id, data) {
  const result = await pool.query(
    `UPDATE inventory_items SET
quantity = COALESCE($3::numeric, quantity),
storage_location = COALESCE($4::text, storage_location),
custom_label = COALESCE($5::text, custom_label),
expiration_date = COALESCE($6::date, expiration_date)
WHERE id = $1 AND user_id = $2 AND status = 'active'
RETURNING id`,
    [
      id,
      userId,
      data.quantity ?? null,
      data.storageLocation ?? null,
      data.customLabel?.trim() ?? null,
      data.expirationDate ?? null,
    ],
  );
  return result.rows[0]?.id;
}

export async function deleteItem(userId, id) {
  const result = await pool.query(
    "DELETE FROM inventory_items WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, userId],
  );
  return result.rowCount > 0;
}

// Reduces an active item and writes the usage log. Call inside a transaction.
// action is 'consumed' or 'discarded'. Returns false if the item does not exist.
export async function reduceItem(client, userId, id, amount, action) {
  const found = await client.query(
    `SELECT catalog_id, quantity::float AS quantity,
(expiration_date - CURRENT_DATE) AS days_left
FROM inventory_items
WHERE id = $1 AND user_id = $2 AND status = 'active'
FOR UPDATE`,
    [id, userId],
  );
  const item = found.rows[0];
  if (!item) return false;

  const used = amount ?? item.quantity;
  if (used > item.quantity) {
    throw new AppError("Amount is more than the quantity in stock", 400);
  }

  await client.query(
    `INSERT INTO usage_log (user_id, catalog_id, quantity, action, was_near_expiry)
VALUES ($1, $2, $3, $4, $5)`,
    [userId, item.catalog_id, used, action, item.days_left <= 3],
  );
  await client.query(
    `UPDATE inventory_items SET
quantity = quantity - $2::numeric,
status = CASE WHEN quantity - $2::numeric <= 0 THEN $3::text ELSE status END
WHERE id = $1`,
    [id, used, action],
  );
  return true;
}

// Takes `amount` of an ingredient from the user's stock, earliest expiry first (used when cooking).
export async function consumeByCatalog(client, userId, catalogId, amount) {
  const rows = await client.query(
    `SELECT id, quantity::float AS quantity FROM inventory_items
WHERE user_id = $1 AND catalog_id = $2 AND status = 'active'
ORDER BY expiration_date
FOR UPDATE`,
    [userId, catalogId],
  );
  let left = amount;
  for (const row of rows.rows) {
    if (left <= 0) break;
    const take = Math.min(left, row.quantity);
    await reduceItem(client, userId, row.id, take, "consumed");
    left -= take;
  }
}

export async function getUsageTotals(userId) {
  const result = await pool.query(
    `SELECT u.action, u.was_near_expiry,
COALESCE(SUM(u.quantity * c.grams_per_unit) / 1000, 0)::float AS kg,
COALESCE(SUM(u.quantity * c.avg_cost_per_unit), 0)::float AS cost,
COALESCE(SUM(u.quantity * c.grams_per_unit / 1000 * c.co2e_per_kg), 0)::float AS co2e
FROM usage_log u
JOIN catalog c ON c.id = u.catalog_id
WHERE u.user_id = $1
GROUP BY u.action, u.was_near_expiry`,
    [userId],
  );
  return result.rows;
}
