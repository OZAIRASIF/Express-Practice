const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET JSON API
router.get("/api", async (req, res) => {
  try {
    const products = await Product.find({}, {
      _id: 1,
      name: 1,
      price: 1,
      description: 1,
      images: 1,
      product_url: 1,
      category: 1,
    });

    res.json({ products });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET EJS View
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({}, {
      _id: 1,
      name: 1,
      price: 1,
      description: 1,
      images: 1,
      product_url: 1,
      category: 1,
    });

    res.render("products", { products });
  } catch (err) {
    console.error("Error rendering products:", err);
    res.status(500).send("Server error");
  }
});

// Debug route: check raw DB data
router.get("/test", async (req, res) => {
  try {
    const products = await Product.find({});
    console.log("📦 Products from DB:", products); // log in terminal
    res.json(products); // return raw JSON
  } catch (err) {
    console.error("❌ DB Test Error:", err);
    res.status(500).json({ error: "DB test failed" });
  }
});


module.exports = router;
