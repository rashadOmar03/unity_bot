const Chat = require("../models/Chat.model");

exports.sendMessage = async (req, res) => {
  const { text } = req.body;

  let chat = await Chat.findOne({ userId: req.userId });
  if (!chat) chat = await Chat.create({ userId: req.userId, messages: [] });

  chat.messages.push({ role: "user", text });
  await chat.save();

  res.json(chat.messages);
};
