// Test Project - Main Entry Point

function greet(name) {
  return `Hello, ${name}! Welcome to the test project.`;
}

function add(a, b) {
  return a + b;
}

module.exports = { greet, add };

// If run directly
if (require.main === module) {
  console.log(greet('Akshay'));
  console.log('Test calculation: 2 + 3 =', add(2, 3));
}
