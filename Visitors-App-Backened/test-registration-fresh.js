const http = require('http');

const userData = JSON.stringify({
  name: 'Test Staff',
  email: 'fresh@test.com',
  password: 'test123'
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/staff/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': userData.length
  }
};

console.log('=== Testing Registration Endpoint ===');
console.log('Data:', userData);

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

req.write(userData);
req.end();
