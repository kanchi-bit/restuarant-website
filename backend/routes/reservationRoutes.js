const express = require("express");
const router = express.Router();

const Reservation = require("../models/Reservation");
const Notification = require("../models/Notification");
const adminAuth = require("../middleware/adminAuth");
const sendEmail = require("../utils/email");

/* ================================
   CREATE RESERVATION (PUBLIC)
================================ */
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, date, time, guests } = req.body;

    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newReservation = new Reservation({
      name,
      email,
      phone,
      date,
      time,
      guests,
      status: "pending",
    });

    await newReservation.save();

    // Create admin notification
    await new Notification({
      message: `New reservation from ${name}`,
      type: "reservation",
    }).save();

    res.status(201).json({
      message: "Reservation booked successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ================================
   GET ALL RESERVATIONS (ADMIN ONLY)
================================ */
router.get("/", adminAuth, async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ================================
   UPDATE RESERVATION STATUS (ADMIN ONLY)
================================ */
router.put("/:id", adminAuth, async (req, res) => {
  try {
    const { status } = req.body;

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!reservation) {
      return res.status(404).json({ error: "Reservation not found" });
    }

    // Send email to customer
    const emailText = `
Hello ${reservation.name},

Your reservation status has been updated to: ${reservation.status}

Date: ${reservation.date}
Time: ${reservation.time}

Thank you,
Vishnu Park Team
    `;

    await sendEmail(
      reservation.email,
      "Reservation Status Update",
      emailText
    );

    // Create notification
    await new Notification({
      message: `Reservation status updated to ${status} for ${reservation.name}`,
      type: "update",
    }).save();

    res.json({
      message: "Reservation updated and email sent",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ================================
   DELETE RESERVATION (ADMIN ONLY)
================================ */
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);

    if (!reservation) {
      return res.status(404).json({ error: "Reservation not found" });
    }

    // Create notification
    await new Notification({
      message: `Reservation deleted for ${reservation.name}`,
      type: "delete",
    }).save();

    res.json({ message: "Reservation deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
