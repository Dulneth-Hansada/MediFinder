const mongoose = require("mongoose");

// A pharmacy shown on MediFinder.
// "registered": a pharmacy user signed up for it; it can publish stock once an administrator approves it.
// "listed": added by the team from public data; shown on the map but has no owner and no stock.
const pharmacySchema = new mongoose.Schema(
  {
    owner_u_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    pharmacyName: { type: String, required: true, trim: true },
    registrationNumber: { type: String, trim: true },
    listingType: { type: String, enum: ["registered", "listed"], default: "registered" },
    registrationStatus: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, lowercase: true, trim: true },
    // GeoJSON point, coordinates are [longitude, latitude]. Used by the nearby search.
    location: {
      type: { type: String, enum: ["Point"] },
      coordinates: { type: [Number], default: undefined },
    },
  },
  { timestamps: true }
);

// Send the id as ph_id, the name the frontend uses
pharmacySchema.set("toJSON", {
  transform(doc, ret) {
    ret.ph_id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

pharmacySchema.index({ location: "2dsphere" });
pharmacySchema.index({ owner_u_id: 1 });

module.exports = mongoose.model("Pharmacy", pharmacySchema);
