const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
  ProductName: { type: String, required: true },
  SoldQuantity: { type: Number, required: true },
  SoldUnitPrice: { type: Number, required: true },
  SoldTotalPrice: { type: Number, required: true },
  SalesDate: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Sales', salesSchema);
