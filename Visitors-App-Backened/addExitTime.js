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

  // Add exit_time column to visitors table
  const addExitTimeColumn = `
    ALTER TABLE visitors
    ADD COLUMN exit_time DATETIME NULL AFTER entry_time,
    ADD COLUMN status ENUM('active', 'exited') DEFAULT 'active' AFTER exit_time
  `;

  connection.query(addExitTimeColumn, (err, result) => {
    if (err) {
      console.error('Error adding exit_time column:', err.message);
    } else {
      console.log('Exit time column added successfully');

      // Update existing visitors to have 'active' status
      const updateExistingVisitors = `
        UPDATE visitors SET status = 'active' WHERE status IS NULL
      `;

      connection.query(updateExistingVisitors, (err, result) => {
        if (err) {
          console.error('Error updating existing visitors:', err.message);
        } else {
          console.log('Existing visitors updated with active status');
        }
      });
    }
  });

  connection.end();
});
