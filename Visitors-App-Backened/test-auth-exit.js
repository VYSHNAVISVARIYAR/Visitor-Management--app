const axios = require('axios');

async function testAuth() {
  try {
    console.log('🔐 Testing login...');
    const response = await axios.post('http://localhost:5000/api/staff/login', {
      email: 'test@admin.com',
      password: 'test123'
    });

    console.log('✅ Login successful!');
    console.log('🔑 New Token:', response.data.token);

    // Test the exit endpoint with the new token
    console.log('\n🚪 Testing exit endpoint...');
    const exitResponse = await axios.put('http://localhost:5000/api/visitors/13/exit', {}, {
      headers: {
        'Authorization': `Bearer ${response.data.token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Exit endpoint successful!');
    console.log('Response:', exitResponse.data);

  } catch (error) {
    console.error('❌ Error:', error.response?.status, error.response?.statusText);
    console.error('Error details:', error.response?.data || error.message);
  }
}

testAuth();
