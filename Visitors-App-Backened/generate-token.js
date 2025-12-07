const axios = require('axios');

async function generateNewToken() {
  try {
    console.log('🔐 Generating new token...');
    const response = await axios.post('http://localhost:5000/api/staff/login', {
      email: 'test@admin.com',
      password: 'test123'
    });

    console.log('✅ New token generated!');
    console.log('🔑 Token:', response.data.token);
    console.log('\n📋 To update frontend localStorage, run:');
    console.log(`localStorage.setItem('token', '${response.data.token}')`);
    console.log('\nOr copy this token and use it in browser console:');
    console.log(`localStorage.setItem('token', '${response.data.token}')`);

    return response.data.token;
  } catch (error) {
    console.error('❌ Error generating token:', error.response?.data || error.message);
    return null;
  }
}

generateNewToken();
