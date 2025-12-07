const http = require('http');

const visitorData = JSON.stringify({
  name: 'Test Visitor',
  contact_number: '9876543210',
  purpose: 'Meeting',
  entry_time: new Date().toISOString(),
  day: new Date().toISOString().split('T')[0]
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/visitors',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': visitorData.length
  }
};

console.log('Testing POST /api/visitors...');
console.log('Data:', visitorData);

const req = http.request(options, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Headers:', res.headers);

  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    try {
      const data = JSON.parse(body);
      console.log('Response data:', data);
    } catch (e) {
      console.log('Raw response:', body);
    }
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});

req.write(visitorData);
req.end();
