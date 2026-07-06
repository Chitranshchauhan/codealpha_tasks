const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use("/api/url", urlRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to CodeAlpha URL Shortener 🚀");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});