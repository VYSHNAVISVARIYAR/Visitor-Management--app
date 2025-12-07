const http = require('http');

const registerData = JSON.stringify({
  name: 'Fresh Test Staff',
  email: 'fresh@college.edu',
  password: 'test123'
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/staff/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': registerData.length
  }
};

console.log('=== Testing Registration Endpoint ===');
console.log('Data:', registerData);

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

req.write(registerData);
req.end();
