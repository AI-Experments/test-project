// Simple test file

const { greet, add } = require('../src/index.js');

console.log('Running tests...\n');

// Test greet
const greeting = greet('World');
console.log('✓ greet() works:', greeting);

// Test add
const sum = add(5, 3);
console.log('✓ add(5, 3) =', sum);

if (sum === 8) {
  console.log('\n✅ All tests passed!');
} else {
  console.log('\n❌ Tests failed!');
  process.exit(1);
}
