const express = require("express");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = 5000;

// Connect to MongoDB (My_store DB)
connectDB();


// Middleware
app.use(express.json());

// View engine
app.set("view engine", "ejs");
app.set("views", "./views");

// Routes
app.use("/", productRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
