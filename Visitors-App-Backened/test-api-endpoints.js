const http = require('http');

// Test GET /api/visitors
console.log('Testing GET /api/visitors...');
const getOptions = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/visitors',
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

const getReq = http.request(getOptions, (res) => {
  console.log('GET Status:', res.statusCode);
  console.log('GET Headers:', res.headers);

  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    try {
      const data = JSON.parse(body);
      console.log('GET Response data:', data);
    } catch (e) {
      console.log('GET Raw response:', body);
    }
  });
});

getReq.on('error', (e) => {
  console.error('GET Error:', e.message);
});

getReq.end();

console.log('\nTesting PUT /api/visitors/1/exit...');
const putData = JSON.stringify({});

const putOptions = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/visitors/1/exit',
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': putData.length
  }
};

const putReq = http.request(putOptions, (res) => {
  console.log('PUT Status:', res.statusCode);
  console.log('PUT Headers:', res.headers);

  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    try {
      const data = JSON.parse(body);
      console.log('PUT Response data:', data);
    } catch (e) {
      console.log('PUT Raw response:', body);
    }
  });
});

putReq.on('error', (e) => {
  console.error('PUT Error:', e.message);
});

putReq.write(putData);
putReq.end();
