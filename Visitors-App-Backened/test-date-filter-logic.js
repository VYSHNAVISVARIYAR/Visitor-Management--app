// Test date filtering logic
const today = new Date();
const todayString = today.toISOString().slice(0, 10);
const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
const monthAgo = new Date(today.getFullYear(), today.getMonth(), 1);

console.log('🔍 Date Filter Test');
console.log('Today:', today.toISOString());
console.log('Today (date only):', todayString);
console.log('Week ago:', weekAgo.toISOString());
console.log('Month start:', monthAgo.toISOString());
console.log('');

// Test visitor dates from the database
const visitorDates = [
  '2025-10-26T18:30:00.000Z',
  '2025-10-26T18:30:00.000Z',
  '2025-10-26T18:30:00.000Z',
  '2025-10-25T18:30:00.000Z',
  '2025-09-21T18:30:00.000Z'
];

console.log('📅 Testing visitor dates:');
visitorDates.forEach((dateStr, index) => {
  const dateOnly = dateStr.split('T')[0];
  const visitorDate = new Date(dateOnly + 'T00:00:00');

  const isToday = dateOnly === todayString;
  const isThisWeek = visitorDate >= weekAgo && visitorDate <= today;
  const isThisMonth = visitorDate >= monthAgo && visitorDate <= today;

  console.log(`Visitor ${index + 1}: ${dateOnly}`);
  console.log(`  Today: ${isToday}`);
  console.log(`  Week: ${isThisWeek}`);
  console.log(`  Month: ${isThisMonth}`);
  console.log('');
});

console.log('📊 Expected counts:');
const todayCount = visitorDates.filter(dateStr => dateStr.split('T')[0] === todayString).length;
const weekCount = visitorDates.filter(dateStr => {
  const visitorDate = new Date(dateStr.split('T')[0] + 'T00:00:00');
  return visitorDate >= weekAgo && visitorDate <= today;
}).length;
const monthCount = visitorDates.filter(dateStr => {
  const visitorDate = new Date(dateStr.split('T')[0] + 'T00:00:00');
  return visitorDate >= monthAgo && visitorDate <= today;
}).length;

console.log(`Today: ${todayCount}`);
console.log(`This Week: ${weekCount}`);
console.log(`This Month: ${monthCount}`);
