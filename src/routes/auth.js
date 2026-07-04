// Authentication Routes
const express = require('express');
const router = express.Router();

// Register
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'Please provide all required fields'
    });
  }

  res.json({
    status: 'success',
    message: 'User registered successfully',
    data: { name, email }
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'Please provide email and password'
    });
  }

  res.json({
    status: 'success',
    message: 'Login successful',
    token: 'jwt_token_here'
  });
});

// Logout
router.post('/logout', (req, res) => {
  res.json({
    status: 'success',
    message: 'Logout successful'
  });
});

module.exports = router;
