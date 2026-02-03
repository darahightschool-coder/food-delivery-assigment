require("dotenv").config();
const express = require("express");
const app = express();

// Middleware to parse JSON bodies from Postman
app.use(express.json());

// Import Routes
const authRoutes = require("./Routes/authRoutes");
const foodRoutes = require("./Routes/foodRoutes");
const orderRoutes = require("./Routes/orderRoutes");

// Route Middlewares
app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);

// FIXED: Changed "/api" to "/api/orders" to match your Postman URL
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
