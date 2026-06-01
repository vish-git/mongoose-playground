const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  amount: Number
});

const Order = mongoose.model(
  "Order",
  orderSchema
);

module.exports = Order;