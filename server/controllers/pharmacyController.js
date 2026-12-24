const Pharmacy = require("../models/Pharmacy");

exports.getNearbyPharmacies = async (req, res, next) => {
    try {
        const lat = Number(req.query.lat);
        const lng = Number(req.query.lng);
        const radiusKm = Math.min(Math.max(Number(req.query.radiusKm) || 5, 0.5), 50);

        const visibleFilter = {
            $or: [
                { listingType: "listed" },
                { listingType: "registered", registrationStatus: "approved" },
            ],
        };

        const query = Pharmacy.find(visibleFilter).limit(20);
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
            query.where("location").near({
                center: { type: "Point", coordinates: [lng, lat] },
                maxDistance: radiusKm * 1000,
            });
        }

        const pharmacies = await query;
        return res.status(200).json({ pharmacies });
    } catch (err) {
        next(err);
    }
};