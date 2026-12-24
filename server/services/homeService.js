const Medicine = require("../models/Medicine");
const Pharmacy = require("../models/Pharmacy");
const Stock = require("../models/Stock");
const { toIdString, decimalToNumber } = require("../utils/serialize");

function parseCoords(query) {
    if (query.lat === undefined || query.lng === undefined) return null;
    const lat = Number(query.lat);
    const lng = Number(query.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
    return { lat, lng };
}

async function buildHomePayload(query = {}) {
    const coords = parseCoords(query);
    const rawRadius = Number(query.radiusKm);
    const radiusKm =
        Number.isFinite(rawRadius) && rawRadius > 0 ? Math.min(rawRadius, 50) : 5;

    const visiblePharmacyFilter = {
        $or: [
            { listingType: "listed" },
            { listingType: "registered", registrationStatus: "approved" },
        ],
    };

    const rawMedicines = await Medicine.find({ recordStatus: "approved" })
        .sort({ createdAt: -1 })
        .limit(8)
        .select(
            "medicineName genericName brandName category dosageForm strength description usageInformation"
        )
        .lean();

    const pharmacyQuery = Pharmacy.find(visiblePharmacyFilter)
        .select(
            "owner_u_id pharmacyName listingType registrationStatus address city location phone email"
        )
        .limit(6);

    if (coords) {
        pharmacyQuery.where("location").near({
            center: { type: "Point", coordinates: [coords.lng, coords.lat] },
            maxDistance: radiusKm * 1000,
        });
    } else {
        pharmacyQuery.sort({ createdAt: -1 });
    }

    const rawPharmacies = await pharmacyQuery.lean();

    const eligiblePharmacyIds = rawPharmacies
        .filter(
            (p) => p.listingType === "registered" && p.registrationStatus === "approved"
        )
        .map((p) => p._id);

    const medicineIds = rawMedicines.map((m) => m._id);

    const stockRows =
        medicineIds.length && eligiblePharmacyIds.length
            ? await Stock.find({
                m_id: { $in: medicineIds },
                ph_id: { $in: eligiblePharmacyIds },
                isListed: true,
                availability: "available",
                quantity: { $gt: 0 },
            })
                .select("ph_id m_id quantity price priceUnit dataSource lastUpdated")
                .lean()
            : [];

    const stockByMedicine = new Map();
    for (const row of stockRows) {
        const key = toIdString(row.m_id);
        const price = decimalToNumber(row.price);
        const prev = stockByMedicine.get(key) || {
            availablePharmacyCount: 0,
            minPriceLkr: null,
            priceUnit: row.priceUnit || null,
        };
        prev.availablePharmacyCount += 1;
        if (price !== null && price > 0) {
            prev.minPriceLkr =
                prev.minPriceLkr === null ? price : Math.min(prev.minPriceLkr, price);
        }
        stockByMedicine.set(key, prev);
    }

    return {
        screen: "01_Home",
        locationApplied: coords ? { ...coords, radiusKm } : null,
        hero: {
            title: "Find your medicines & nearby pharmacies easily",
            actions: [
                { key: "find_medicines", label: "Find Medicines", route: "/medicines" },
                { key: "nearby_pharmacies", label: "Nearby Pharmacies", route: "/pharmacies" },
                { key: "scan_prescription", label: "Scan Prescription", route: "/prescriptions/scan" },
                { key: "ask_medi_chat", label: "Ask Medi Chat", route: "/chat" },
            ],
        },
        sections: {
            topMedicines: rawMedicines.map((m) => ({
                m_id: toIdString(m._id),
                medicineName: m.medicineName,
                genericName: m.genericName,
                brandName: m.brandName || null,
                category: m.category,
                dosageForm: m.dosageForm,
                strength: m.strength,
                description: m.description,
                usageInformation: m.usageInformation || "",
                availability: stockByMedicine.get(toIdString(m._id)) || {
                    availablePharmacyCount: 0,
                    minPriceLkr: null,
                    priceUnit: null,
                },
            })),
            nearbyPharmacies: rawPharmacies.map((p) => {
                const canPublishStock =
                    p.listingType === "registered" && p.registrationStatus === "approved";
                return {
                    ph_id: toIdString(p._id),
                    pharmacyName: p.pharmacyName,
                    listingType: p.listingType,
                    canPublishStock,
                    address: p.address,
                    city: p.city,
                    location: p.location,
                    phone: p.phone,
                    email: p.email || null,
                };
            }),
        },
        footer: {
            screen: "11_Footer",
            links: [
                { label: "Home", route: "/" },
                { label: "Pharmacy Portal", route: "/portal", role: "pharmacy_user" },
                { label: "Admin Panel", route: "/admin", role: "administrator" },
            ],
        },
    };
}

module.exports = { buildHomePayload };