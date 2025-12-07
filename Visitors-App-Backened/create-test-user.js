const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

async function createTestUser() {
  const testUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123'
  };

  try {
    const hashedPassword = await bcrypt.hash(testUser.password, 10);

    connection.query(
      'INSERT INTO staff (name, email, password) VALUES (?, ?, ?)',
      [testUser.name, testUser.email, hashedPassword],
      (err, result) => {
        if (err) {
          console.error('Error creating test user:', err);
        } else {
          console.log('✅ Test user created successfully!');
          console.log('Email: test@example.com');
          console.log('Password: password123');
        }
        connection.end();
      }
    );
  } catch (error) {
    console.error('Error:', error);
    connection.end();
  }
}

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
    return;
  }
  console.log('Connected to database successfully');
  createTestUser();
});
