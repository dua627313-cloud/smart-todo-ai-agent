import pg from "pg";
import dotenv from "dotenv";
dotenv.config();
const { Pool } = pg
const pool = new Pool({connectionString: process.env.DATABASE_URL});
await pool.query(`
    CREATE TABLE IF NOT EXISTS todos(
    id SERIAL PRIMARY KEY,
    todo TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW())
`);
export default pool;
