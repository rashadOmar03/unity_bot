const mongoose = require("mongoose");

const ChatSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  messages: [
    {
      role: String,
      text: String
    }
  ]
});

module.exports = mongoose.model("Chat", ChatSchema);
