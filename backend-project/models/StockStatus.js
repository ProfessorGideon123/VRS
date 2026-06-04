const mongoose = require('mongoose');

const stockStatusSchema = new mongoose.Schema({
  ProductName: { type: String, required: true, unique: true },
  AvailableQuantity: { type: Number, required: true },
  SoldQuantity: { type: Number, required: true },
  RemainingQuantity: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('StockStatus', stockStatusSchema);
