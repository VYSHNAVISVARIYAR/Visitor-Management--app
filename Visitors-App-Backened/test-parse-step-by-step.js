// Test parseVisitorDate function step by step
function isValidDateString(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

function parseVisitorDate(dayString) {
  console.log(`\n🔍 Parsing: "${dayString}"`);

  if (!isValidDateString(dayString)) {
    console.log('❌ isValidDateString returned false');
    return null;
  }
  console.log('✅ isValidDateString returned true');

  // Extract date part from ISO string (format: YYYY-MM-DDTHH:MM:SS.000Z)
  const dateOnly = dayString.split('T')[0];
  console.log(`📅 Extracted date part: "${dateOnly}"`);

  const dateString = dateOnly + 'T00:00:00';
  console.log(`🕐 Adding time: "${dateString}"`);

  const date = new Date(dateString);
  console.log(`📆 Created Date object: ${date}`);
  console.log(`⏱️ getTime(): ${date.getTime()}`);
  console.log(`❓ isNaN(getTime()): ${isNaN(date.getTime())}`);

  // Double-check that the parsed date is also valid
  const result = !isNaN(date.getTime()) ? date : null;
  console.log(`🎯 Final result: ${result}`);
  return result;
}

console.log('🧪 Testing UPDATED parseVisitorDate function step by step:');
console.log('');

const testDates = [
  '2025-10-26T18:30:00.000Z',
  '2025-10-25T18:30:00.000Z'
];

testDates.forEach((dateStr, index) => {
  console.log(`\n=== Test ${index + 1} ===`);
  parseVisitorDate(dateStr);
});
