const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/visitors',
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

console.log('Testing visitor API endpoint...');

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

req.end();
