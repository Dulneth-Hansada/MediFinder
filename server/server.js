const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("MediFind Backend is Running!");
});

// Server port
const PORT = process.env.PORT || 5001;

// Start server
app.listen(PORT, () => {
    console.log(`MediFind server running on port ${PORT}`);
});
