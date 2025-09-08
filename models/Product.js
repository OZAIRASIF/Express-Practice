const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: String,
  description: String,
  images: [String],
  product_url: String,
  category: String,
});

// 👇 Force mongoose to use "Products" collection
module.exports = mongoose.model("Product", productSchema, "Products");
