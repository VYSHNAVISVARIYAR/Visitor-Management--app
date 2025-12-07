const axios = require('axios');

async function testAPI() {
  try {
    console.log('Testing visitors API...');
    const response = await axios.get('http://localhost:5000/api/visitors', {
      headers: {
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzAsImVtYWlsIjoidGVzdEBhZG1pbi5jb20iLCJpYXQiOjE3NjE1Njk5ODcsImV4cCI6MTc2MTU3MzU4N30.W_el7cxI5YzHTIkwCErFBa0kmyRVChHz-pN4uflOwaA'
      }
    });

    console.log('✅ API Response successful');
    console.log('Total visitors:', response.data.length);
    console.log('\n📋 Sample visitor data:');

    if (response.data.length > 0) {
      console.log(JSON.stringify(response.data[0], null, 2));
    }

    if (response.data.length > 1) {
      console.log('\n📋 Second visitor:');
      console.log(JSON.stringify(response.data[1], null, 2));
    }

  } catch (error) {
    console.error('❌ API Error:', error.response?.status, error.response?.statusText);
    console.error('Error details:', error.response?.data || error.message);
  }
}

testAPI();
