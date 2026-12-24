const Medicine = require("../models/Medicine");
const { buildHomePayload } = require("../services/homeService");

exports.getHome = async (req, res, next) => {
    try {
        const payload = await buildHomePayload(req.query);
        return res.status(200).json(payload);
    } catch (err) {
        next(err);
    }
};

exports.listMedicines = async (req, res, next) => {
    try {
        const q = (req.query.q || "").trim().toLowerCase();
        const filter = { recordStatus: "approved" };
        if (q) {
            filter.$or = [
                { searchTerms: { $regex: `^${q}` } },
                { $text: { $search: q } },
            ];
        }
        const items = await Medicine.find(filter).limit(30);
        return res.status(200).json({ items });
    } catch (err) {
        next(err);
    }
};