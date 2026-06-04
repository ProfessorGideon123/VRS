const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);

router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { ProductName, Category, Quantity, UnitPrice, TotalPrice } = req.body;
    const existing = await Product.findOne({ ProductName });
    if (existing) {
      return res.status(400).json({ message: 'Product already exists' });
    }
    await Product.create({ ProductName, Category, Quantity, UnitPrice, TotalPrice });
    res.status(201).json({ message: 'Product added successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
