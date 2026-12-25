const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    // administrator accounts are made with `npm run create-admin`, never through signup
    role: { type: String, enum: ["customer", "pharmacy_user", "administrator"], default: "customer" },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, select: false }, // never returned unless asked for
  },
  { timestamps: true }
);

// Hash the password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.checkPassword = function (password) {
  return bcrypt.compare(password, this.password);
};

// What the API sends back (no password)
userSchema.methods.toJSON = function () {
  const { _id, role, fullName, email, phone, createdAt } = this;
  return { id: _id, role, fullName, email, phone, createdAt };
};

module.exports = mongoose.model("User", userSchema);
