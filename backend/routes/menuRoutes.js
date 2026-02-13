const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Menu = require("../models/Menu");
const auth = require("../middleware/auth");


// --------- MULTER SETUP (PUT HERE) ---------

const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, file.originalname)
});

const upload = multer({ storage });

// --------- END MULTER SETUP ---------


// ADD MENU ITEM
router.post("/", async (req, res) => {
  try {
    const newItem = new Menu(req.body);
    await newItem.save();
    res.status(201).json({ message: "Menu Item Added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// GET MENU ITEMS
router.get("/", async (req, res) => {
  try {
    const menu = await Menu.find();
    res.json(menu);
  } catch (error) {
    res.json([]);
  }
});


// --------- IMAGE UPLOAD ROUTE ---------

router.post("/upload", upload.single("image"), (req, res) => {
  res.json({ path: req.file.filename });
});

// --------- END UPLOAD ROUTE ---------


// DELETE MENU ITEM
router.delete("/:id", auth, async (req, res) => {
  await Menu.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});


// UPDATE MENU ITEM
router.put("/:id", auth, async (req, res) => {
  await Menu.findByIdAndUpdate(req.params.id, req.body);
  res.json("Updated");
});


module.exports = router;
