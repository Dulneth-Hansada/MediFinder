const express = require("express");
const { rateLimit } = require("express-rate-limit");
const { register, login, logout, me } = require("../controllers/authController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

// At most 10 failed attempts per 15 minutes from one IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { message: "Too many attempts. Wait a few minutes and try again." },
});

router.post("/register", limiter, register);
router.post("/login", limiter, login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);

module.exports = router;
