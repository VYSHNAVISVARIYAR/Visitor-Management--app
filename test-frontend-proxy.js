const http = require('http');

// Test proxy routing for staff registration
const registerData = JSON.stringify({
  name: 'Frontend Test',
  email: 'frontendtest@college.edu',
  password: 'test123'
});

const options = {
  hostname: 'localhost',
  port: 3000,  // Frontend port
  path: '/staff/register',  // Frontend route
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': registerData.length
  }
};

console.log('=== Testing Frontend Proxy ===');
console.log('Frontend URL: http://localhost:3000/staff/register');
console.log('Expected Backend URL: http://localhost:5000/api/staff/register');
console.log('Data:', registerData);

const req = http.request(options, (res) => {
  console.log('\n=== Response ===');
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
      console.log('Response data:', JSON.stringify(data, null, 2));
    } catch (e) {
      console.log('Raw response:', body);
    }
  });
});

req.on('error', (e) => {
  console.error('\n=== Request Error ===');
  console.error('Error:', e.message);
  console.error('This suggests the proxy is not working correctly');
});

console.log('\nSending request...');
req.write(registerData);
req.end();
