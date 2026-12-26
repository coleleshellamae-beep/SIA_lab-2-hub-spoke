const express = require('express');

const app = express();

const PORT = 5003;

// Sample Data
const orders = [
  {
    id: 1,
    userID: 'user1',
    productID: 1,
    quantity: 2,
    totalPrice: 300.00,
    orderDate: '2026-06-01'
  },
  {
    id: 2,
    userID: 'user2',
    productID: 2,
    quantity: 1,
    totalPrice: 120.00,
    orderDate: '2026-06-02'
  },
  {
    id: 3,
    userID: 'user3',
    productID: 3,
    quantity: 3,
    totalPrice: 390.00,
    orderDate: '2026-06-03'
  }
];

// Endpoint: GET /orders
app.get('/orders', (req, res) => {
  console.log(
    'Order Service: Returning',
    orders.length,
    'orders'
  );

  res.json({
    service: 'Order Service',
    status: 'success',
    data: orders,
    time: new Date().toISOString()
  });
});

// Health check: GET /ping
app.get('/ping', (req, res) => {
  res.json({
    service: 'Order Service',
    status: 'online',
    time: new Date().toISOString()
  });
});

// Start service
app.listen(PORT, () => {
  console.log('='.repeat(40));
  console.log(`ORDER SERVICE STARTED ON PORT ${PORT}`);
  console.log('='.repeat(40));
  console.log(`PORT: ${PORT}`);
  console.log(`GET /orders - Returns ${orders.length} orders`);
  console.log('GET /ping - Health check');
  console.log('='.repeat(40));
});