const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Contact = require("../models/Contact");
const sendEmail = require("../utils/email");

// CREATE NEW CONTACT MESSAGE
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newContact = new Contact({
      name,
      email,
      message,
    });

    await newContact.save();

    const emailText = `
New Contact Message:

Name: ${name}
Email: ${email}
Message: ${message}
    `;

    await sendEmail(
      process.env.EMAIL_USER,
      "New Contact Form Message",
      emailText
    );

    res.status(201).json({ message: "Message Sent Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL CONTACT MESSAGES
router.get("/", async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.json([]);
  }
});

// ✅ MOVE REPLY ROUTE BEFORE DELETE ROUTE
router.post("/reply", async (req, res) => {
  try {
    const { email, message } = req.body;

    if (!email || !message) {
      return res.status(400).json({ error: "Email and message required" });
    }

    const emailText = `
Hello,

You have received a reply from Vishnu Park Admin:

${message}

Thank you,
Vishnu Park Team
    `;

    await sendEmail(email, "Reply from Vishnu Park", emailText);

    res.json({ message: "Reply sent successfully" });
  } catch (error) {
    console.log("Reply Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE MESSAGE (MUST BE LAST)
router.delete("/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
