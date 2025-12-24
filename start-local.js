const { spawn } = require('child_process');
const path = require('path');

console.log('Starting Portfolio Website Locally...');

// Start API server
const apiServer = spawn('node', ['api/index.js'], {
  stdio: 'inherit',
  shell: true
});

// Start frontend server after a delay
setTimeout(() => {
  const frontendServer = spawn('node', ['server.js'], {
    stdio: 'inherit',
    shell: true
  });
}, 2000);

// Handle cleanup
process.on('SIGINT', () => {
  console.log('\nShutting down servers...');
  process.exit();
});