require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {

    await User.deleteOne({ email: "admin@gmail.com" });

    const hashed = await bcrypt.hash("admin123", 10);

    const admin = new User({
      email: "admin@gmail.com",
      password: hashed,
      role: "admin"
    });

    await admin.save();

    console.log("Admin user RESET and created successfully");

    mongoose.disconnect();
  })
  .catch(err => console.log(err));
