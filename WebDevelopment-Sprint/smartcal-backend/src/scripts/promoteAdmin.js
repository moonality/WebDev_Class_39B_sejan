import pool from "../config/db.js";

const email = process.argv[2]?.trim().toLowerCase();

if (!email) {
  console.error("Usage: npm run admin:promote -- <email>");
  process.exitCode = 1;
} else {
  try {
    const result = await pool.query(
      `UPDATE users SET role = 'admin'
WHERE email = $1
RETURNING id, name, email, role`,
      [email],
    );
    if (result.rowCount === 0) {
      throw new Error(`No account found for ${email}`);
    }
    console.log("Admin promoted:", result.rows[0]);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}
