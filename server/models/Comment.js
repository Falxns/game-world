const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  gameId: String,
  userId: String,
  nickname: String,
  text: String,
});

module.exports = mongoose.model("Comment", commentSchema, "comments");
