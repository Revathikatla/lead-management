// ============================================
// DATABASE CONNECTION - db.js
// ============================================
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'leadsdb',
  password: 'Revathi0987',
  port: 5432,
});

// Test database connection
pool.on('error', (err) => {
  console.error('Unexpected pool error:', err);
});

pool.on('connect', () => {
  console.log('Database connected successfully');
});

module.exports = pool;
