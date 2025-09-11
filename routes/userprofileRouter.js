const express = require("express");
const router = express.Router();
const userProfileController = require('../controllers/userprofileController');

// Routes
router.post("/", userProfileController.createProfile);
router.get("/", userProfileController.getProfiles);
router.get("/:id", userProfileController.getProfileById);
router.put("/:id", userProfileController.updateProfile);
router.delete("/:id", userProfileController.deleteProfile);

module.exports = router;
