// Test updated parseVisitorDate function logic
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

console.log('🧪 Testing UPDATED parseVisitorDate function:');
console.log('');

const testDates = [
  '2025-10-26T18:30:00.000Z',
  '2025-10-25T18:30:00.000Z',
  '2025-09-21T18:30:00.000Z',
  'invalid-date',
  null,
  undefined
];

testDates.forEach((dateStr, index) => {
  console.log(`Test ${index + 1}: ${dateStr}`);
  console.log(`  isValidDateString: ${isValidDateString(dateStr)}`);
  console.log(`  parseVisitorDate: ${parseVisitorDate(dateStr)}`);
  if (parseVisitorDate(dateStr)) {
    console.log(`  ISO Date: ${parseVisitorDate(dateStr).toISOString().slice(0, 10)}`);
  }
  console.log('');
});
