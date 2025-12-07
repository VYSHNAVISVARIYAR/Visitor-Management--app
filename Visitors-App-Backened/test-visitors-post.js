const http = require('http');

const visitorData = JSON.stringify({
  name: 'Test Visitor',
  contact_number: '9876543210',
  purpose: 'Meeting',
  entry_time: new Date().toISOString().slice(0, 19).replace('T', ' '),
  day: new Date().toISOString().slice(0, 10)
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/visitors',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': visitorData.length
    // No Authorization header - should trigger development bypass
  }
};

console.log('=== Testing POST /api/visitors (No Auth) ===');
console.log('Data:', visitorData);

const req = http.request(options, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', JSON.stringify(res.headers, null, 2));

  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
    console.log('Response chunk:', chunk.toString());
  });

  res.on('end', () => {
    try {
      const data = JSON.parse(body);
      console.log('Response:', JSON.stringify(data, null, 2));
    } catch (e) {
      console.log('Raw response:', body);
    }
  });
});

req.on('error', (e) => {
  console.error('Request error:', e);
});

req.write(visitorData);
req.end();
