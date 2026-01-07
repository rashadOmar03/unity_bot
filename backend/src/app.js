const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

module.exports = app;
const authRoutes = require("./routes/auth.routes");
app.use("/auth", authRoutes);

const chatRoutes = require("./routes/chat.routes");
app.use("/chat", chatRoutes);
