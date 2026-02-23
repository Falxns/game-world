const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  nickname: String,
  email: String,
  password: String,
  isAdmin: Boolean,
});

module.exports = mongoose.model("User", userSchema, "users");
