const express = require("express");
const router = express.Router();

const User = require("../models/User");   // FIXED
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json("Admin not found");
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return res.status(400).json("Invalid Credentials");
    }

    const token = jwt.sign(
      { id: user._id },
      "secretkey"
    );

    res.json({ token });

  } catch (error) {
    res.status(500).json("Server Error");
  }
});

module.exports = router;
