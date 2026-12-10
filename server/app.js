const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

app.use("/api/auth", require("./routes/authRoutes"));

app.use((req, res) => res.status(404).json({ message: "Not found." }));

// Any error not handled above ends up here
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: "An account with this email already exists." });
  if (err.type === "entity.parse.failed") return res.status(400).json({ message: "Invalid JSON." });
  console.error(err);
  res.status(500).json({ message: "Something went wrong. Try again." });
});

module.exports = app;
