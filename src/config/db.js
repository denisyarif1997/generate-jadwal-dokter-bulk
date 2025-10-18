require('dotenv').config(); // 🟢 load .env dulu
const { Pool } = require('pg');

// console.log('📦 DB_PASS type:', typeof process.env.DB_PASS, '| value:', process.env.DB_PASS);

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT,
});

// Tes koneksi
pool.query('SELECT NOW()', (err, result) => {
  if (err) {
    console.error('❌ Database connection error:', err);
  } else {
    console.log('✅ Connected to PostgreSQL:', result.rows);
  }
});

module.exports = pool;
