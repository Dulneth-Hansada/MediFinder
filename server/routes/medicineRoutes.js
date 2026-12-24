const express = require("express");
const router = express.Router();
const medicineController = require("../controllers/medicineController");

router.get("/home", medicineController.getHome);
router.get("/", medicineController.listMedicines);

module.exports = router;