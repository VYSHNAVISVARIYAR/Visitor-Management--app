// Test the complete filtering logic
function isValidDateString(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

function parseVisitorDate(dayString) {
  if (!isValidDateString(dayString)) return null;
  // Extract date part from ISO string (format: YYYY-MM-DDTHH:MM:SS.000Z)
  const dateOnly = dayString.split('T')[0];
  const date = new Date(dateOnly + 'T00:00:00');
  // Double-check that the parsed date is also valid
  return !isNaN(date.getTime()) ? date : null;
}

function testFiltering() {
  const today = new Date();
  const todayString = today.toISOString().slice(0, 10);
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(today.getFullYear(), today.getMonth(), 1);

  console.log('🔍 Testing complete filtering logic:');
  console.log('Today:', todayString);
  console.log('Week ago:', weekAgo.toISOString().slice(0, 10));
  console.log('Month start:', monthAgo.toISOString().slice(0, 10));
  console.log('');

  const visitorDates = [
    '2025-10-26T18:30:00.000Z',
    '2025-10-25T18:30:00.000Z',
    '2025-10-24T18:30:00.000Z',
    '2025-10-20T18:30:00.000Z',
    '2025-09-21T18:30:00.000Z'
  ];

  visitorDates.forEach((dateStr, index) => {
    const visitorDate = parseVisitorDate(dateStr);

    console.log(`\n👤 Visitor ${index + 1}: ${dateStr.split('T')[0]}`);
    console.log(`  Parsed date: ${visitorDate ? visitorDate.toISOString().slice(0, 10) : 'NULL'}`);

    if (visitorDate) {
      // Test today filter
      const todayMatch = dateStr.split('T')[0] === todayString;
      console.log(`  Today filter: ${todayMatch}`);

      // Test week filter
      const weekMatch = visitorDate >= weekAgo && visitorDate <= today;
      console.log(`  Week filter: ${weekMatch} (${visitorDate.toISOString().slice(0, 10)} >= ${weekAgo.toISOString().slice(0, 10)} && <= ${today.toISOString().slice(0, 10)})`);

      // Test month filter
      const monthMatch = visitorDate >= monthAgo && visitorDate <= today;
      console.log(`  Month filter: ${monthMatch} (${visitorDate.toISOString().slice(0, 10)} >= ${monthAgo.toISOString().slice(0, 10)} && <= ${today.toISOString().slice(0, 10)})`);
    } else {
      console.log('  ❌ All filters: false (invalid date)');
    }
  });
}

testFiltering();
