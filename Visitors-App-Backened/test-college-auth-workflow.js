const http = require('http');

// Test complete authentication workflow for college visitor management
async function testCompleteAuthWorkflow() {
  console.log('🏛️  COLLEGE VISITOR MANAGEMENT SYSTEM - AUTHENTICATION TEST\n');
  console.log('📋 Testing complete authentication workflow...\n');

  // 1. First register a test staff account
  const registerData = JSON.stringify({
    name: 'College Administrator',
    email: 'admin@college.edu',
    password: 'admin123'
  });

  console.log('1️⃣  STEP 1: Staff Registration');
  console.log('   Registering college administrator...');
  const registerResponse = await makeRequest('POST', '/api/staff/register', registerData);
  console.log(`   ✅ Status: ${registerResponse.statusCode} - ${registerResponse.message}\n`);

  // 2. Login with the registered account
  const loginData = JSON.stringify({
    email: 'admin@college.edu',
    password: 'admin123'
  });

  console.log('2️⃣  STEP 2: Staff Login');
  console.log('   Logging in with college administrator credentials...');
  const loginResponse = await makeRequest('POST', '/api/staff/login', loginData);
  console.log(`   ✅ Status: ${loginResponse.statusCode} - ${loginResponse.message}`);
  console.log(`   🔑 Token Generated: ${loginResponse.token ? '✅ Yes' : '❌ No'}\n`);

  if (loginResponse.token) {
    const token = loginResponse.token;

    // 3. Test adding a visitor with authentication
    const visitorData = JSON.stringify({
      name: 'Dr. John Smith',
      contact_number: '9876543210',
      purpose: 'Academic Meeting',
      entry_time: new Date().toISOString().slice(0, 19).replace('T', ' '),
      day: new Date().toISOString().slice(0, 10)
    });

    console.log('3️⃣  STEP 3: Add Visitor (Authenticated)');
    console.log('   Adding visitor with proper authentication...');
    const addVisitorResponse = await makeRequest('POST', '/api/visitors', visitorData, token);
    console.log(`   ✅ Status: ${addVisitorResponse.statusCode} - ${addVisitorResponse.message}\n`);

    // 4. Test getting visitors list with authentication
    console.log('4️⃣  STEP 4: View Visitors (Authenticated)');
    console.log('   Getting visitors list with authentication...');
    const getVisitorsResponse = await makeRequest('GET', '/api/visitors', null, token);
    console.log(`   ✅ Status: ${getVisitorsResponse.statusCode} - ${getVisitorsResponse.length || 0} visitors retrieved\n`);

    // 5. Test unauthorized access (should fail)
    console.log('5️⃣  STEP 5: Test Unauthorized Access');
    console.log('   Attempting to add visitor without authentication...');
    const unauthorizedResponse = await makeRequest('POST', '/api/visitors', visitorData);
    console.log(`   ❌ Status: ${unauthorizedResponse.statusCode} - ${unauthorizedResponse.message}`);
    console.log(`   🔒 Security: ${unauthorizedResponse.statusCode === 401 ? '✅ Working' : '❌ Vulnerable'}\n`);

    // 6. Test with invalid token (should fail)
    console.log('6️⃣  STEP 6: Test Invalid Token');
    console.log('   Attempting to add visitor with invalid token...');
    const invalidTokenResponse = await makeRequest('POST', '/api/visitors', visitorData, 'invalid-token');
    console.log(`   ❌ Status: ${invalidTokenResponse.statusCode} - ${invalidTokenResponse.message}`);
    console.log(`   🔒 Security: ${invalidTokenResponse.statusCode === 403 ? '✅ Working' : '❌ Vulnerable'}\n`);

    console.log('🎉 AUTHENTICATION WORKFLOW TEST COMPLETED!');
    console.log('📊 Summary:');
    console.log(`   - Staff Registration: ✅ ${registerResponse.statusCode === 200 ? 'SUCCESS' : 'FAILED'}`);
    console.log(`   - Staff Login: ✅ ${loginResponse.statusCode === 200 ? 'SUCCESS' : 'FAILED'}`);
    console.log(`   - Add Visitor (Auth): ✅ ${addVisitorResponse.statusCode === 200 ? 'SUCCESS' : 'FAILED'}`);
    console.log(`   - View Visitors (Auth): ✅ ${getVisitorsResponse.statusCode === 200 ? 'SUCCESS' : 'FAILED'}`);
    console.log(`   - Unauthorized Access: ✅ ${unauthorizedResponse.statusCode === 401 ? 'BLOCKED' : 'ALLOWED'}`);
    console.log(`   - Invalid Token: ✅ ${invalidTokenResponse.statusCode === 403 ? 'BLOCKED' : 'ALLOWED'}`);

    const allTestsPassed = [registerResponse, loginResponse, addVisitorResponse, getVisitorsResponse]
      .every(r => r.statusCode === 200) &&
      unauthorizedResponse.statusCode === 401 &&
      invalidTokenResponse.statusCode === 403;

    console.log(`\n🏆 OVERALL RESULT: ${allTestsPassed ? '✅ ALL TESTS PASSED' : '❌ SOME TESTS FAILED'}`);

  } else {
    console.log('❌ Login failed - cannot continue testing');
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
          resolve({ statusCode: res.statusCode, ...responseData });
        } catch (e) {
          resolve({ statusCode: res.statusCode, message: body || 'No response body' });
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

testCompleteAuthWorkflow().catch(console.error);
