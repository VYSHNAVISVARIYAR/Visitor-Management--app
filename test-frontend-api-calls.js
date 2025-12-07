const axios = require('axios');

// Test the same API call that the frontend makes
const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Same as frontend API.js
});

async function testFrontendAPI() {
  console.log('=== Testing Frontend API Calls ===');
  console.log('API Base URL: http://localhost:5000/api');

  const registerData = {
    name: 'API Test Staff',
    email: 'apitest@college.edu',
    password: 'test123'
  };

  console.log('\n1. Testing Registration API Call');
  console.log('Frontend Call: API.post("/staff/register", data)');
  console.log('Actual URL: http://localhost:5000/api/staff/register');
  console.log('Data:', registerData);

  try {
    const response = await API.post('/staff/register', registerData);
    console.log('✅ SUCCESS!');
    console.log('Status:', response.status);
    console.log('Message:', response.data.message);
  } catch (error) {
    console.log('❌ FAILED!');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data?.message || error.message);
  }

  console.log('\n2. Testing Login API Call');
  const loginData = {
    email: 'apitest@college.edu',
    password: 'test123'
  };

  console.log('Frontend Call: API.post("/staff/login", data)');
  console.log('Actual URL: http://localhost:5000/api/staff/login');

  try {
    const response = await API.post('/staff/login', loginData);
    console.log('✅ SUCCESS!');
    console.log('Status:', response.status);
    console.log('Message:', response.data.message);
    console.log('Token received:', !!response.data.token);
  } catch (error) {
    console.log('❌ FAILED!');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data?.message || error.message);
  }
}

testFrontendAPI();
