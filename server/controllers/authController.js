const jwt = require("jsonwebtoken");
const User = require("../models/User");

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9\s()-]{9,18}$/;
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

const text = (value) => (typeof value === "string" ? value.trim() : "");

// Log the user in by putting a JWT in an httpOnly cookie.
// "Remember me" keeps it 30 days, otherwise it goes when the browser closes.
function sendLoginCookie(res, user, remember) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: remember ? "30d" : "1d" });
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    ...(remember && { maxAge: THIRTY_DAYS }),
  });
}

// POST /api/auth/register
async function register(req, res) {
  const role = text(req.body.role) || "customer";
  const fullName = text(req.body.fullName);
  const email = text(req.body.email).toLowerCase();
  const phone = text(req.body.phone);
  const password = typeof req.body.password === "string" ? req.body.password : "";

  // Same checks and messages as the Register page (client/src/utils/validation.js)
  const error = (message) => res.status(400).json({ message });
  if (!["customer", "pharmacy"].includes(role)) return error("Choose Customer or Pharmacy User.");
  if (!fullName) return error("Enter your full name.");
  if (!email) return error("Enter your email address.");
  if (!EMAIL.test(email)) return error("Enter a valid email address, like name@example.com.");
  if (!phone) return error("Enter your phone number.");
  if (!PHONE.test(phone)) return error("Enter a valid phone number.");
  if (!password) return error("Enter a password.");
  if (password.length < 8) return error("Use at least 8 characters.");
  if (req.body.confirmPassword !== undefined) {
    if (!req.body.confirmPassword) return error("Confirm your password.");
    if (req.body.confirmPassword !== password) return error("Passwords do not match.");
  }

  if (await User.exists({ email })) {
    return res.status(409).json({ message: "An account with this email already exists. Log in instead." });
  }

  const user = await User.create({ role, fullName, email, phone, password });
  sendLoginCookie(res, user, false);
  res.status(201).json({ user });
}

// POST /api/auth/login
async function login(req, res) {
  const email = text(req.body.email).toLowerCase();
  const password = typeof req.body.password === "string" ? req.body.password : "";
  // Same checks and messages as the Login page
  const error = (message) => res.status(400).json({ message });
  if (!email) return error("Enter your email address.");
  if (!EMAIL.test(email)) return error("Enter a valid email address, like name@example.com.");
  if (!password) return error("Enter your password.");

  const user = await User.findOne({ email }).select("+password");
  // Same message either way, so nobody can find out which emails have accounts
  if (!user || !(await user.checkPassword(password))) {
    return res.status(401).json({ message: "Incorrect email or password." });
  }

  sendLoginCookie(res, user, req.body.remember === true);
  res.json({ user });
}

// POST /api/auth/logout
function logout(req, res) {
  res.clearCookie("token");
  res.json({ message: "Logged out." });
}

// GET /api/auth/me
function me(req, res) {
  res.json({ user: req.user });
}

module.exports = { register, login, logout, me };
