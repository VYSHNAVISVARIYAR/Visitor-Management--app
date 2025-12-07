const axios = require('axios');

async function testStaffAPI() {
  try {
    console.log('🔐 Testing staff API endpoints...\n');

    // Test login first
    const loginResponse = await axios.post('http://localhost:5000/api/staff/login', {
      email: 'test@admin.com',
      password: 'test123'
    });

    console.log('✅ Login successful');
    const token = loginResponse.data.token;

    // Test get staff
    const staffResponse = await axios.get('http://localhost:5000/api/staff', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Get staff successful');
    console.log(`📋 Staff members: ${staffResponse.data.length}`);

    staffResponse.data.forEach((member, index) => {
      console.log(`  ${index + 1}. ${member.name} (${member.email})`);
    });

  } catch (error) {
    console.error('❌ Error:', error.response?.status, error.response?.statusText);
    if (error.response?.data) {
      console.error('📄 Response:', error.response.data);
    } else {
      console.error('📄 Error message:', error.message);
    }
  }
}

testStaffAPI();
