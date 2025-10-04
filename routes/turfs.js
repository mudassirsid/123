// backend/routes/turfs.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const db = require("../config/db");

// Create uploads folder if not exists
const fs = require("fs");
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// === Add Turf ===
router.post("/add", upload.single("turfPhoto"), (req, res) => {
  const { turfName, turfLocation, turfPrice, managerId } = req.body;
  const turfPhoto = req.file ? req.file.filename : null;

  if (!turfName || !turfLocation || !turfPrice || !turfPhoto || !managerId) {
    return res.status(400).json({ message: "All fields are required!" });
  }

  const sql = `
    INSERT INTO turfs (manager_id, name, location, price_per_hour, photo)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [managerId, turfName, turfLocation, turfPrice, turfPhoto], (err) => {
    if (err) {
      console.error("DB Insert Error:", err);
      return res.status(500).json({ message: "Database error while adding turf" });
    }
    res.json({ message: "Turf added successfully!" });
  });
});

module.exports = router;
