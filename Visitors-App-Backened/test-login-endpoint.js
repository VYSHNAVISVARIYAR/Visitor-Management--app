const http = require('http');

const loginData = JSON.stringify({
  email: 'admin@test.com',
  password: 'test123'
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/staff/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': loginData.length
  }
};

console.log('=== Testing POST /api/staff/login ===');
console.log('Data:', loginData);

const req = http.request(options, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Headers:', JSON.stringify(res.headers, null, 2));

  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
    console.log('Received chunk:', chunk.toString());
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
  console.error('Error:', e);
});

req.write(loginData);
req.end();
