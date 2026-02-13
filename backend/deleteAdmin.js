const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

async function deleteAdmin() {
  try {
    await User.deleteOne({ email: "admin@gmail.com" });
    console.log("Old admin user deleted");
    process.exit();
  } catch (error) {
    console.log(error.message);
    process.exit();
  }
}

deleteAdmin();
