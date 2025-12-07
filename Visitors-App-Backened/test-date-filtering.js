const axios = require('axios');

async function testDateFiltering() {
  try {
    console.log('🔍 Testing date filtering logic...\n');

    const response = await axios.get('http://localhost:5000/api/visitors', {
      headers: {
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzAsImVtYWlsIjoidGVzdEBhZG1pbi5jb20iLCJpYXQiOjE3NjE1Njk5ODcsImV4cCI6MTc2MTU3MzU4N30.W_el7cxI5YzHTIkwCErFBa0kmyRVChHz-pN4uflOwaA'
      }
    });

    const visitors = response.data;
    const today = new Date();
    const todayString = today.toISOString().slice(0, 10);
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getFullYear(), today.getMonth(), 1);

    console.log(`📅 Today: ${todayString}`);
    console.log(`📅 Week ago: ${weekAgo.toISOString().slice(0, 10)}`);
    console.log(`📅 Month start: ${monthAgo.toISOString().slice(0, 10)}\n`);

    let todayCount = 0;
    let weekCount = 0;
    let monthCount = 0;

    visitors.forEach(visitor => {
      if (visitor.day) {
        const visitorDateOnly = visitor.day.split('T')[0];
        const visitorDate = new Date(visitorDateOnly + 'T00:00:00');

        if (visitorDateOnly === todayString) todayCount++;
        if (!isNaN(visitorDate.getTime()) && visitorDate >= weekAgo && visitorDate <= today) weekCount++;
        if (!isNaN(visitorDate.getTime()) && visitorDate >= monthAgo && visitorDate <= today) monthCount++;

        console.log(`👤 ${visitor.name}: ${visitorDateOnly} (Today: ${visitorDateOnly === todayString}, Week: ${!isNaN(visitorDate.getTime()) && visitorDate >= weekAgo && visitorDate <= today}, Month: ${!isNaN(visitorDate.getTime()) && visitorDate >= monthAgo && visitorDate <= today})`);
      }
    });

    console.log(`\n📊 Expected counts:`);
    console.log(`  Today: ${todayCount}`);
    console.log(`  This Week: ${weekCount}`);
    console.log(`  This Month: ${monthCount}`);
    console.log(`  Total: ${visitors.length}`);

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

testDateFiltering();
