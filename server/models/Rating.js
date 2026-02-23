const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({
  gameId: String,
  userId: String,
  value: Number,
});

module.exports = mongoose.model("Rating", ratingSchema, "ratings");
