
const express = require('express');
const app = express();
const PORT = 5001;

// Sample Data
const users = [
  {
    id: 1,
    name: 'Emer Doro',
    email: 'Senjuemer@example.com',
    role: 'admin'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'user'
  },
  {
    id: 3,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'user'
  }
];

// Endpoint: Get all users
app.get('/users', (req, res) => {
  console.log('User Service: Returning', users.length, 'users');

  res.json({
    service: 'User Service',
    status: 'success',
    data: users,
    time: new Date().toISOString()
  });
});

// Health check: GET /ping
app.get('/ping', (req, res) => {
  res.json({
    service: 'User Service',
    status: 'online',
    time: new Date().toISOString()
  });
});

// Start service
app.listen(PORT, () => {
  console.log('='.repeat(40));
  console.log(`USER SERVICE STARTED ON PORT ${PORT}`);
  console.log('='.repeat(40));
  console.log(`PORT: ${PORT}`);
  console.log(`GET /users - Returns ${users.length} users`);
  console.log('GET /ping - Health check');
  console.log('='.repeat(40));
});
