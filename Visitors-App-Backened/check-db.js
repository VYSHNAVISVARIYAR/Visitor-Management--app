require('dotenv').config();
const mysql = require('mysql2/promise');

async function checkDB() {
  try {
    const conn = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });
    console.log('Connected to database');
    const [rows] = await conn.query('SHOW TABLES');
    console.log('Tables:', rows);
    const [staff] = await conn.query('SELECT id, name, email FROM staff');
    console.log('Staff users:', staff);
    process.exit(0);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
}

checkDB();
