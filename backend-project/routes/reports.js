const express = require('express');
const router = express.Router();
const Sales = require('../models/Sales');
const StockStatus = require('../models/StockStatus');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);

router.get('/daily-sales', async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date) : new Date();
    targetDate.setHours(0, 0, 0, 0);
    const nextDay = new Date(targetDate);
    nextDay.setDate(nextDay.getDate() + 1);

    const sales = await Sales.find({
      SalesDate: { $gte: targetDate, $lt: nextDay },
    }).sort({ SalesDate: 1 });

    res.json({
      date: targetDate.toISOString().split('T')[0],
      records: sales,
      count: sales.length,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/daily-stock', async (req, res) => {
  try {
    const stock = await StockStatus.find().sort({ ProductName: 1 });
    const report = stock.map((s) => ({
      ProductName: s.ProductName,
      StoredQuantity: s.AvailableQuantity,
      SoldQuantity: s.SoldQuantity,
      RemainingQuantity: s.RemainingQuantity,
    }));
    res.json({ records: report, count: report.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
