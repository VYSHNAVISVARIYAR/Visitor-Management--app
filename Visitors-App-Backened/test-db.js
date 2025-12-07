const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'variyar@2002',
  database: 'visitor_app'
});

connection.connect((err) => {
  if (err) {
    console.error('Connection failed:', err.message);
    return;
  }
  console.log('Connected successfully');

  // Check if database exists
  connection.query('SHOW TABLES', (err, results) => {
    if (err) {
      console.error('Query failed:', err.message);
    } else {
      console.log('Tables:', results.map(r => Object.values(r)[0]));
    }

    // Check staff table structure
    connection.query('DESCRIBE staff', (err, results) => {
      if (err) {
        console.error('Staff table error:', err.message);
      } else {
        console.log('Staff table structure:', results.map(r => r.Field));
      }
      connection.end();
    });
  });
});
