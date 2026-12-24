const express = require("express");
const router = express.Router();
const pharmacyController = require("../controllers/pharmacyController");

router.get("/nearby", pharmacyController.getNearbyPharmacies);

module.exports = router;