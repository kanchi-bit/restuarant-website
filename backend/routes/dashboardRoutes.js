const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");
const adminAuth = require("../middleware/adminAuth");

router.get("/stats", adminAuth, async (req, res) => {
  try {
    const total = await Reservation.countDocuments();
    const pending = await Reservation.countDocuments({ status: "pending" });
    const approved = await Reservation.countDocuments({ status: "approved" });
    const rejected = await Reservation.countDocuments({ status: "rejected" });

    res.json({ total, pending, approved, rejected });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
