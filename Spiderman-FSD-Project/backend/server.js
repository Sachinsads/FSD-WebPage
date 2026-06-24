const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const { authMiddleware, adminMiddleware } = require("./middleware/auth");
const authRoutes = require("./routes/auth");
const User = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/spidermanDB");

// Use auth routes
app.use("/", authRoutes);

// Admin-only route
app.get("/count", authMiddleware, adminMiddleware, async (req, res) => {
  const count = await User.countDocuments({ role: "member" });
  res.json({ memberCount: count });
});

app.listen(3001, () => console.log("Backend running on port 3001"));
