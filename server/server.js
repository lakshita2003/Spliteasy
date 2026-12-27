const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Import routes
const expenseRoutes = require("./routes/expenseRoutes");
const personRoutes = require("./routes/personRoutes");

// Connect API routes
app.use("/api/expenses", expenseRoutes);
app.use("/api/people", personRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("SplitEasy Backend is running!");
});

// Connect MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });