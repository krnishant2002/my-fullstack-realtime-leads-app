const express= require ("express");

const bcrypt = require("bcryptjs")

const jwt =require("jsonwebtoken")
const User =require ("../models/User.js");

const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed, role });
    await user.save();

    res.json({ msg: "Signup successful" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Invalid password" });

    const token = jwt.sign({ id: user._id, role: user.role, email:user.email, name:user.name }, "SECRET_KEY", { expiresIn: "1d" });

    res.json({ token, role: user.role,name:user.name,email:user.email });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;