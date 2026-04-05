const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// POST /api/auth/login — Admin Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check against env credentials
    const isEmailMatch = email === process.env.ADMIN_EMAIL;
    const isPasswordMatch = password === process.env.ADMIN_PASSWORD;

    if (!isEmailMatch || !isPasswordMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Generate JWT token (expires in 24 hours)
    const token = jwt.sign(
      { email, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({
      message: "Login successful!",
      token,
      admin: { email, role: "admin" },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/auth/verify — Verify token is still valid
router.get("/verify", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ valid: false });

  const token = authHeader.split(" ")[1];
  try {
    jwt.verify(token, process.env.JWT_SECRET);
    res.json({ valid: true });
  } catch {
    res.json({ valid: false });
  }
});

module.exports = router;
