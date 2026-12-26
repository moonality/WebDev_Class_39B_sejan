import pool from "../config/db.js";

export async function createUsersTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'user'
CHECK (role IN ('user', 'admin')),
dietary_flags TEXT[] NOT NULL DEFAULT '{}',
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  await pool.query(`
ALTER TABLE users
ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'user'
`);
  await pool.query(`
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check
`);
  await pool.query(`
ALTER TABLE users
ADD CONSTRAINT users_role_check CHECK (role IN ('user', 'admin'))
`);
}

const PUBLIC_COLUMNS = "id, name, email, role, avatar_url, dietary_flags, created_at";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createUser(name, email, passwordHash) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash)
VALUES ($1, $2, $3)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash],
  );
  return result.rows[0];
}

export async function updateDietaryFlags(id, flags) {
  const result = await pool.query(
    `UPDATE users SET dietary_flags = $2 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id, flags],
  );
  return result.rows[0];
}

export async function addAvatarColumn() {
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url TEXT");
}

export async function updateName(id, name) {
  const result = await pool.query(
    `UPDATE users SET name = $2 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id, name],
  );
  return result.rows[0];
}

export async function updateAvatar(id, url) {
  const result = await pool.query(
    `UPDATE users SET avatar_url = $2 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id, url],
  );
  return result.rows[0];
}
