const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Connect to MySQL
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err.message);
    return;
  }
  console.log('Connected to MySQL database');

  // Create tables
  const createStaffTable = `
    CREATE TABLE IF NOT EXISTS staff (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const createVisitorsTable = `
    CREATE TABLE IF NOT EXISTS visitors (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      contact_number VARCHAR(20) NOT NULL,
      purpose TEXT NOT NULL,
      entry_time DATETIME NOT NULL,
      day DATE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  connection.query(createStaffTable, (err, result) => {
    if (err) {
      console.error('Error creating staff table:', err.message);
    } else {
      console.log('Staff table created successfully');
    }
  });

  connection.query(createVisitorsTable, (err, result) => {
    if (err) {
      console.error('Error creating visitors table:', err.message);
    } else {
      console.log('Visitors table created successfully');
    }
  });

  connection.end();
});
