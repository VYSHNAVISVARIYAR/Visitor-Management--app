const http = require('http');

// Test complete authentication workflow
async function testAuthWorkflow() {
  console.log('=== Testing Complete Authentication Workflow ===\n');

  // 1. First register a test staff account
  const registerData = JSON.stringify({
    name: 'Test Staff',
    email: 'test@college.edu',
    password: 'test123'
  });

  console.log('1. Registering test staff account...');
  await makeRequest('POST', '/api/staff/register', registerData);

  // 2. Login with the registered account
  const loginData = JSON.stringify({
    email: 'test@college.edu',
    password: 'test123'
  });

  console.log('\n2. Logging in with test account...');
  const loginResponse = await makeRequest('POST', '/api/staff/login', loginData);

  if (loginResponse.token) {
    console.log('\n✅ Login successful! Token received:', loginResponse.token.substring(0, 20) + '...');

    // 3. Test adding a visitor with the token
    const visitorData = JSON.stringify({
      name: 'John Doe',
      contact_number: '9876543210',
      purpose: 'Meeting',
      entry_time: new Date().toISOString().slice(0, 19).replace('T', ' '),
      day: new Date().toISOString().slice(0, 10)
    });

    console.log('\n3. Adding visitor with authentication token...');
    await makeRequest('POST', '/api/visitors', visitorData, loginResponse.token);

    // 4. Test getting visitors list with token
    console.log('\n4. Getting visitors list with authentication token...');
    await makeRequest('GET', '/api/visitors', null, loginResponse.token);

  } else {
    console.log('\n❌ Login failed!');
  }
}

function makeRequest(method, path, data, token) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data ? data.length : 0
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          const responseData = JSON.parse(body);
          console.log(`   Status: ${res.statusCode}`);
          if (responseData.message) console.log(`   Message: ${responseData.message}`);
          if (responseData.token) console.log(`   Token: ${responseData.token.substring(0, 20)}...`);
          if (responseData.error) console.log(`   Error: ${responseData.error}`);
          resolve(responseData);
        } catch (e) {
          console.log(`   Status: ${res.statusCode}`);
          console.log(`   Raw Response: ${body}`);
          resolve({ statusCode: res.statusCode, body });
        }
      });
    });

    req.on('error', (e) => {
      console.error('Request error:', e);
      reject(e);
    });

    if (data) {
      req.write(data);
    }
    req.end();
  });
}

testAuthWorkflow().catch(console.error);
