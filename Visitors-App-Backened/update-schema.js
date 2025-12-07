const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'variyar@2002',
  database: 'visitor_app'
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.message);
    return;
  }

  console.log('🔧 Updating database schema...\n');

  // Add status column
  connection.query('ALTER TABLE visitors ADD COLUMN status ENUM(\'active\', \'exited\') DEFAULT \'active\'', (err, result) => {
    if (err && !err.message.includes('Duplicate column')) {
      console.error('Error adding status column:', err.message);
    } else {
      console.log('✅ Status column added successfully');
    }

    // Add exit_time column
    connection.query('ALTER TABLE visitors ADD COLUMN exit_time DATETIME NULL', (err, result) => {
      if (err && !err.message.includes('Duplicate column')) {
        console.error('Error adding exit_time column:', err.message);
      } else {
        console.log('✅ Exit time column added successfully');
      }

      // Update existing visitors
      connection.query('UPDATE visitors SET status = \'active\' WHERE status IS NULL', (err, result) => {
        if (err) {
          console.error('Error updating visitor status:', err.message);
        } else {
          console.log('✅ Existing visitors updated with active status');
        }

        // Show updated visitors
        connection.query('SELECT id, name, contact_number, purpose, status, exit_time FROM visitors ORDER BY id DESC', (err, results) => {
          if (err) {
            console.error('Error fetching visitors:', err.message);
          } else {
            console.log('\n📋 Updated Visitors:');
            console.log('=' .repeat(60));
            results.forEach((visitor, index) => {
              console.log(`${index + 1}. ID: ${visitor.id}`);
              console.log(`   Name: ${visitor.name}`);
              console.log(`   Status: ${visitor.status}`);
              console.log(`   Exit Time: ${visitor.exit_time || 'Not set'}`);
              console.log('');
            });
          }

          connection.end();
        });
      });
    });
  });
});
