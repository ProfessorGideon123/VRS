const express = require('express');
const router = express.Router();
const StockStatus = require('../models/StockStatus');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);

router.get('/', async (req, res) => {
  try {
    const stock = await StockStatus.find().sort({ createdAt: -1 });
    res.json(stock);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { ProductName, AvailableQuantity, SoldQuantity, RemainingQuantity } = req.body;
    const existing = await StockStatus.findOne({ ProductName });
    if (existing) {
      return res.status(400).json({ message: 'Stock status for this product already exists' });
    }
    await StockStatus.create({ ProductName, AvailableQuantity, SoldQuantity, RemainingQuantity });
    res.status(201).json({ message: 'Stock status added successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { ProductName, AvailableQuantity, SoldQuantity, RemainingQuantity } = req.body;
    const item = await StockStatus.findByIdAndUpdate(req.params.id, {
      ProductName, AvailableQuantity, SoldQuantity, RemainingQuantity,
    });
    if (!item) {
      return res.status(404).json({ message: 'Stock status not found' });
    }
    res.json({ message: 'Stock status updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const item = await StockStatus.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Stock status not found' });
    }
    res.json({ message: 'Stock status deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
