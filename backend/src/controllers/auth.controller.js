const User = require("../models/user.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const generateCode = require("../utils/generateCode");
const mailer = require("../config/mail");

exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);
  const code = generateCode();

  const user = await User.create({
    name,
    email,
    password: hashed,
    verificationCode: code
  });

  await mailer.sendMail({
    to: email,
    subject: "Verify your account",
    text: `Your code is ${code}`
  });

  res.json({ message: "Verification code sent" });
};

exports.verify = async (req, res) => {
  const { email, code } = req.body;

  const user = await User.findOne({ email });

  if (user.verificationCode !== code)
    return res.status(400).json({ error: "Invalid code" });

  user.verified = true;
  user.verificationCode = null;
  await user.save();

  res.json({ message: "Verified successfully" });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !user.verified)
    return res.status(401).json({ error: "Unauthorized" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: "Wrong password" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token });
};
