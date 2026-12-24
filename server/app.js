const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const pharmacyRoutes = require("./routes/pharmacyRoutes");

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

function mountRouter(path, router, name) {
    if (typeof router !== "function") {
        throw new Error(`Invalid router export in ${name}: expected Router function, got ${typeof router}`);
    }
    app.use(path, router);
}

mountRouter("/api/auth", authRoutes, "routes/authRoutes.js");
mountRouter("/api/medicines", medicineRoutes, "routes/medicineRoutes.js");
mountRouter("/api/pharmacies", pharmacyRoutes, "routes/pharmacyRoutes.js");

app.use((err, req, res, next) => {
    const status = err.statusCode || 500;
    res.status(status).json({ error: err.message || "Internal server error" });
});

module.exports = app;