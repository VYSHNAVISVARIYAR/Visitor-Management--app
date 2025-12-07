const axios = require('axios');

async function testConnection() {
  try {
    // Test root endpoint
    const rootResponse = await axios.get('http://localhost:5000/');
    console.log('✅ Root endpoint works:', rootResponse.data);

    // Test login with existing user
    const loginResponse = await axios.post('http://localhost:5000/api/staff/login', {
      email: 'known@test.com',
      password: 'password123'
    });

    console.log('✅ Login successful!');
    console.log('Response:', loginResponse.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
  }
}

testConnection();
