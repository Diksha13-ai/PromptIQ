const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(cors());

app.use(helmet());

app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));

module.exports = app;

app.use(
  "/api/chat",
  require("./routes/chatRoutes")
);

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/chat", require("./routes/chatRoutes"));