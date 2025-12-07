const http = require('http');

const userData = JSON.stringify({
  name: 'Test User',
  email: 'test@example.com',
  password: 'test123',
  confirmPassword: 'test123'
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

console.log('Testing POST /api/staff/register...');
console.log('Data:', userData);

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

req.write(userData);
req.end();
