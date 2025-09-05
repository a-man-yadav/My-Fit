const express = require("express");
const { updateProfile, getProfile } = require("../controllers/profileController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Update profile (create or update)
router.patch("/update", protect, updateProfile);

// ✅ Get profile (for logged in user)
router.get("/get", protect, getProfile);

module.exports = router;
