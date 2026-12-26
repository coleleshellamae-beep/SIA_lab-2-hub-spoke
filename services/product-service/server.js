const express = require('express');

const app = express();

const PORT = 5002;

// Sample Data
const products = [
  {
    id: 1,
    name: 'Crispy Pata',
    category: 'Food',
    price: 150.00,
    instock: true
  },
  {
    id: 2,
    name: 'Adobo',
    category: 'Food',
    price: 120.00,
    instock: true
  },
  {
    id: 3,
    name: 'Sinigang',
    category: 'Food',
    price: 130.00,
    instock: true
  }
];

// Endpoint: Get all products
app.get('/products', (req, res) => {
  console.log('Product Service: Returning', products.length, 'products');

  res.json({
    service: 'Product Service',
    status: 'success',
    data: products,
    time: new Date().toISOString()
  });
});

// Health check: GET /ping
app.get('/ping', (req, res) => {
  res.json({
    service: 'Product Service',
    status: 'online',
    time: new Date().toISOString()
  });
});

// Start service
app.listen(PORT, () => {
  console.log('='.repeat(40));
  console.log(`PRODUCT SERVICE STARTED ON PORT ${PORT}`);
  console.log('='.repeat(40));
  console.log(`PORT: ${PORT}`);
  console.log(`GET /products - Returns ${products.length} products`);
  console.log('GET /ping - Health check');
  console.log('='.repeat(40));
});
