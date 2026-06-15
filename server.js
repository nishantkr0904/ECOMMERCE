const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

dotenv.config();

// Create the Express app
const app = express();

// Parse JSON request bodies
app.use(express.json());

// Connect to MongoDB
connectDB();

// Simple home route
app.get("/", (req, res) => {
  res.send("E-Commerce Backend API is running");
});

// Register routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
