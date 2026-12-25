// Creates the administrator account from ADMIN_* values in .env. Run: npm run create-admin
// Running it again updates that account's name, phone and password.
require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const User = require("../models/User");

const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PHONE, ADMIN_PASSWORD } = process.env;

async function main() {
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PHONE || !ADMIN_PASSWORD) {
    throw new Error("Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PHONE and ADMIN_PASSWORD in .env first.");
  }
  if (ADMIN_PASSWORD.length < 8) throw new Error("ADMIN_PASSWORD must be at least 8 characters.");

  await mongoose.connect(MONGO_URI);
  const email = ADMIN_EMAIL.trim().toLowerCase();
  const admin = (await User.findOne({ email })) || new User({ email });
  const isNew = admin.isNew;
  Object.assign(admin, { role: "administrator", fullName: ADMIN_NAME, phone: ADMIN_PHONE, password: ADMIN_PASSWORD });
  await admin.save(); // the password is hashed by the User model
  console.log(`${isNew ? "Created" : "Updated"} administrator ${email}`);
}

main()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
