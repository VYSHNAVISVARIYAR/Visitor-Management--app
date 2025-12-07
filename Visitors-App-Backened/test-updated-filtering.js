// Test updated filtering logic with UTC dates
function isValidDateString(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

function parseVisitorDate(dayString) {
  if (!isValidDateString(dayString)) return null;
  // Extract date part from ISO string (format: YYYY-MM-DDTHH:MM:SS.000Z)
  const dateOnly = dayString.split('T')[0];
  // Parse in UTC to avoid timezone conversion issues
  const date = new Date(dateOnly + 'T00:00:00Z');
  // Double-check that the parsed date is also valid
  return !isNaN(date.getTime()) ? date : null;
}

function testUpdatedFiltering() {
  const today = new Date();
  const todayString = today.toISOString().slice(0, 10);
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(today.getFullYear(), today.getMonth(), 1);

  // Convert to UTC dates
  const weekAgoUTC = new Date(weekAgo.toISOString().slice(0, 10) + 'T00:00:00Z');
  const monthAgoUTC = new Date(monthAgo.toISOString().slice(0, 10) + 'T00:00:00Z');
  const todayUTC = new Date(todayString + 'T00:00:00Z');

  console.log('🔍 Testing UPDATED filtering logic with UTC:');
  console.log('Today:', todayString);
  console.log('Today UTC:', todayUTC.toISOString().slice(0, 10));
  console.log('Week ago UTC:', weekAgoUTC.toISOString().slice(0, 10));
  console.log('Month start UTC:', monthAgoUTC.toISOString().slice(0, 10));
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

      // Test week filter (UTC comparison)
      const weekMatch = visitorDate >= weekAgoUTC && visitorDate <= todayUTC;
      console.log(`  Week filter: ${weekMatch} (${visitorDate.toISOString().slice(0, 10)} >= ${weekAgoUTC.toISOString().slice(0, 10)} && <= ${todayUTC.toISOString().slice(0, 10)})`);

      // Test month filter (UTC comparison)
      const monthMatch = visitorDate >= monthAgoUTC && visitorDate <= todayUTC;
      console.log(`  Month filter: ${monthMatch} (${visitorDate.toISOString().slice(0, 10)} >= ${monthAgoUTC.toISOString().slice(0, 10)} && <= ${todayUTC.toISOString().slice(0, 10)})`);
    } else {
      console.log('  ❌ All filters: false (invalid date)');
    }
  });
}

testUpdatedFiltering();
