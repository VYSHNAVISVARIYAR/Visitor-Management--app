// Test isValidDateString function specifically
function isValidDateString(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

console.log('🧪 Testing isValidDateString function:');
console.log('');

const testDates = [
  '2025-10-26T18:30:00.000Z',
  '2025-10-25T18:30:00.000Z',
  '2025-09-21T18:30:00.000Z',
  '2025-10-27',
  'invalid-date'
];

testDates.forEach((dateStr, index) => {
  console.log(`Test ${index + 1}: "${dateStr}"`);
  console.log(`  isValidDateString: ${isValidDateString(dateStr)}`);
  const date = new Date(dateStr);
  console.log(`  Date object: ${date}`);
  console.log(`  getTime(): ${date.getTime()}`);
  console.log(`  isNaN(getTime()): ${isNaN(date.getTime())}`);
  console.log('');
});
