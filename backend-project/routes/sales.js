const express = require('express');
const router = express.Router();
const Sales = require('../models/Sales');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);

router.get('/', async (req, res) => {
  try {
    const sales = await Sales.find().sort({ createdAt: -1 });
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { ProductName, SoldQuantity, SoldUnitPrice, SoldTotalPrice, SalesDate } = req.body;
    await Sales.create({ ProductName, SoldQuantity, SoldUnitPrice, SoldTotalPrice, SalesDate });
    res.status(201).json({ message: 'Sale recorded successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
