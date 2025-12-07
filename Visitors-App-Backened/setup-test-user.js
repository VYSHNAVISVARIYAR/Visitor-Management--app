const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
    return;
  }
  console.log('Connected to database successfully');

  // Check existing staff users
  connection.query('SELECT id, name, email FROM staff', (err, results) => {
    if (err) {
      console.error('Error fetching staff:', err);
    } else {
      console.log('Existing staff users:');
      if (results.length === 0) {
        console.log('No staff users found. Creating a test user...');

        // Create test user
        const testUser = {
          name: 'Test Admin',
          email: 'admin@test.com',
          password: 'test123'
        };

        bcrypt.hash(testUser.password, 10, (err, hashedPassword) => {
          if (err) {
            console.error('Error hashing password:', err);
            connection.end();
            return;
          }

          connection.query(
            'INSERT INTO staff (name, email, password) VALUES (?, ?, ?)',
            [testUser.name, testUser.email, hashedPassword],
            (err, result) => {
              if (err) {
                console.error('Error creating test user:', err);
              } else {
                console.log('✅ Test user created successfully!');
                console.log('Email: admin@test.com');
                console.log('Password: test123');

                // Generate token for test user
                const token = jwt.sign(
                  { id: result.insertId, email: testUser.email },
                  process.env.JWT_SECRET,
                  { expiresIn: '24h' }
                );
                console.log('Token:', token);
              }
              connection.end();
            }
          );
        });
      } else {
        results.forEach(user => {
          console.log(`- ${user.name} (${user.email})`);
        });
        connection.end();
      }
    }
  });
});
