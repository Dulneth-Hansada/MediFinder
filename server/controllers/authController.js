const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Pharmacy = require("../models/Pharmacy");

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

// A pharmacy user's response also carries their pharmacy, so the frontend can show "waiting for approval"
async function withPharmacy(user) {
  if (user.role !== "pharmacy_user") return { user };
  return { user, pharmacy: await Pharmacy.findOne({ owner_u_id: user._id }) };
}

// The pharmacy part of a pharmacy signup. Returns an error message, or the fields to save.
function readPharmacy(p) {
  const pharmacy = {
    pharmacyName: text(p.pharmacyName),
    registrationNumber: text(p.registrationNumber),
    address: text(p.address),
    city: text(p.city),
    phone: text(p.phone),
    email: text(p.email).toLowerCase(),
  };
  if (!pharmacy.pharmacyName) return "Enter the pharmacy name.";
  if (!pharmacy.registrationNumber) return "Enter the pharmacy registration number.";
  if (!pharmacy.email) return "Enter the pharmacy email address.";
  if (!EMAIL.test(pharmacy.email)) return "Enter a valid pharmacy email address.";
  if (!pharmacy.phone) return "Enter the pharmacy contact number.";
  if (!PHONE.test(pharmacy.phone)) return "Enter a valid contact number.";
  if (!pharmacy.address) return "Enter the pharmacy address.";
  if (!pharmacy.city) return "Enter the city.";

  // Map position is optional at signup
  if (p.latitude !== undefined && p.longitude !== undefined && p.latitude !== "" && p.longitude !== "") {
    const lat = Number(p.latitude);
    const lng = Number(p.longitude);
    if (!Number.isFinite(lat) || lat < -90 || lat > 90) return "Latitude must be between -90 and 90.";
    if (!Number.isFinite(lng) || lng < -180 || lng > 180) return "Longitude must be between -180 and 180.";
    pharmacy.location = { type: "Point", coordinates: [lng, lat] };
  }
  return pharmacy;
}

// POST /api/auth/register
// Customer form sends the fields flat. Pharmacy form sends { user: {...}, pharmacy: {...} }.
async function register(req, res) {
  const body = req.body.user && typeof req.body.user === "object" ? req.body.user : req.body;
  let role = text(body.role) || "customer";
  if (role === "pharmacy") role = "pharmacy_user";
  // Some pages send fullName, others firstName and lastName
  const fullName = text(body.fullName) || [text(body.firstName), text(body.lastName)].filter(Boolean).join(" ");
  const email = text(body.email).toLowerCase();
  const phone = text(body.phone);
  const password = typeof body.password === "string" ? body.password : "";

  // Same checks and messages as the Register page (client/src/utils/validation.js)
  const error = (message) => res.status(400).json({ message });
  if (!["customer", "pharmacy_user"].includes(role)) return error("Choose Customer or Pharmacy User.");
  if (!fullName) return error("Enter your full name.");
  if (!email) return error("Enter your email address.");
  if (!EMAIL.test(email)) return error("Enter a valid email address, like name@example.com.");
  if (!phone) return error("Enter your phone number.");
  if (!PHONE.test(phone)) return error("Enter a valid phone number.");
  if (!password) return error("Enter a password.");
  if (password.length < 8) return error("Use at least 8 characters.");
  if (body.confirmPassword !== undefined) {
    if (!body.confirmPassword) return error("Confirm your password.");
    if (body.confirmPassword !== password) return error("Passwords do not match.");
  }

  let pharmacy = null;
  if (role === "pharmacy_user") {
    pharmacy = readPharmacy(req.body.pharmacy || {});
    if (typeof pharmacy === "string") return error(pharmacy);
  }

  if (await User.exists({ email })) {
    return res.status(409).json({ message: "An account with this email already exists. Log in instead." });
  }

  const user = await User.create({ role, fullName, email, phone, password });
  if (pharmacy) {
    // New pharmacies always start as pending, whatever the form sends. An administrator approves them.
    try {
      pharmacy = await Pharmacy.create({
        ...pharmacy,
        owner_u_id: user._id,
        listingType: "registered",
        registrationStatus: "pending",
      });
    } catch (err) {
      await User.deleteOne({ _id: user._id }); // don't leave an account without its pharmacy
      throw err;
    }
  }

  sendLoginCookie(res, user, false);
  res.status(201).json(pharmacy ? { user, pharmacy } : { user });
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
  res.json(await withPharmacy(user));
}

// POST /api/auth/logout
function logout(req, res) {
  res.clearCookie("token");
  res.json({ message: "Logged out." });
}

// GET /api/auth/me
async function me(req, res) {
  res.json(await withPharmacy(req.user));
}

module.exports = { register, login, logout, me };
