const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema({
  title: String,
  imageUrl: String,
  platform: String,
  genre: String,
  maturity: Number,
  price: Number,
  desc: String,
  userId: String,
});

module.exports = mongoose.model("Game", gameSchema, "games");
