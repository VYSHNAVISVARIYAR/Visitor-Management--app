const axios = require('axios');

async function testCORS() {
  try {
    const response = await axios.post('http://localhost:5000/api/staff/login', {
      email: 'known@test.com',
      password: 'password123'
    }, {
      headers: {
        'Origin': 'http://localhost:3001'
      }
    });

    console.log('✅ CORS test successful!');
    console.log('Response headers:', response.headers);
  } catch (error) {
    console.error('❌ CORS test failed:', error.response?.data || error.message);
  }
}

testCORS();
