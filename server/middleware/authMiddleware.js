const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Lets only logged-in users through. The user is then available as req.user.
async function requireAuth(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Log in to continue." });

  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
    if (!req.user) return res.status(401).json({ message: "Log in to continue." });
    next();
  } catch {
    res.status(401).json({ message: "Your session has expired. Log in again." });
  }
}

// Use after requireAuth, e.g. requireRole("pharmacy_user") or requireRole("pharmacy_user", "administrator")
function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) return res.status(403).json({ message: "You don't have access to this." });
    next();
  };
}

module.exports = { requireAuth, requireRole };
