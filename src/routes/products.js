// Products Routes
const express = require('express');
const router = express.Router();

// Get all products
router.get('/', (req, res) => {
  res.json({
    message: 'Get all products',
    status: 'success'
  });
});

// Get single product
router.get('/:id', (req, res) => {
  res.json({
    message: `Get product ${req.params.id}`,
    status: 'success'
  });
});

// Create product (Admin only)
router.post('/', (req, res) => {
  res.json({
    message: 'Product created',
    status: 'success'
  });
});

// Update product (Admin only)
router.put('/:id', (req, res) => {
  res.json({
    message: `Product ${req.params.id} updated`,
    status: 'success'
  });
});

// Delete product (Admin only)
router.delete('/:id', (req, res) => {
  res.json({
    message: `Product ${req.params.id} deleted`,
    status: 'success'
  });
});

module.exports = router;
