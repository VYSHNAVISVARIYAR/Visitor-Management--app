const axios = require('axios');

async function testStaffEndpoints() {
  try {
    console.log('🔐 Testing staff management endpoints...\n');

    // Test login to get token
    console.log('1. Testing staff login...');
    const loginResponse = await axios.post('http://localhost:5000/api/staff/login', {
      email: 'test@admin.com',
      password: 'test123'
    });

    const token = loginResponse.data.token;
    console.log('✅ Login successful');
    console.log('🔑 Token received');

    // Test get all staff
    console.log('\n2. Testing get all staff...');
    const staffResponse = await axios.get('http://localhost:5000/api/staff', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Get staff successful');
    console.log(`📋 Found ${staffResponse.data.length} staff members`);

    // Test create new staff (if needed)
    console.log('\n3. Testing create staff...');
    const createResponse = await axios.post('http://localhost:5000/api/staff/register', {
      name: 'Test Staff Member',
      email: 'teststaff@admin.com',
      password: 'test123'
    });

    console.log('✅ Staff creation successful');

    // Test get staff again to see new member
    const staffResponse2 = await axios.get('http://localhost:5000/api/staff', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log(`📋 Now found ${staffResponse2.data.length} staff members`);
    console.log('\n🎯 Staff management endpoints working correctly!');

  } catch (error) {
    console.error('❌ Error:', error.response?.status, error.response?.statusText);
    console.error('Error details:', error.response?.data || error.message);
  }
}

testStaffEndpoints();
