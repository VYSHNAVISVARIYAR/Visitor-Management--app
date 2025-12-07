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

  console.log('🔍 Checking visitors in database...\n');

  // Check all visitors
  connection.query('SELECT id, name, contact_number, purpose, status, exit_time FROM visitors ORDER BY id DESC', (err, results) => {
    if (err) {
      console.error('Error fetching visitors:', err.message);
    } else {
      console.log('📋 Current Visitors:');
      console.log('=' .repeat(60));
      results.forEach((visitor, index) => {
        console.log(`${index + 1}. ID: ${visitor.id}`);
        console.log(`   Name: ${visitor.name}`);
        console.log(`   Contact: ${visitor.contact_number}`);
        console.log(`   Purpose: ${visitor.purpose}`);
        console.log(`   Status: ${visitor.status}`);
        console.log(`   Exit Time: ${visitor.exit_time || 'Not set'}`);
        console.log('');
      });

      if (results.length === 0) {
        console.log('❌ No visitors found. Please add some visitors first.');
      }
    }

    connection.end();
  });
});
