const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  ProductName: { type: String, required: true, unique: true },
  Category: { type: String, required: true },
  Quantity: { type: Number, required: true },
  UnitPrice: { type: Number, required: true },
  TotalPrice: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
