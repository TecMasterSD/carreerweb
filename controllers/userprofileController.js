const UserProfile = require('../models/userprofile');

//  Create Profile
exports.createProfile = async (req, res) => {
  try {
    const profile = await UserProfile.create(req.body);
    res.status(201).json(profile);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

//  Get All Profiles (with user info)
exports.getProfiles = async (req, res) => {
  try {
    const profiles = await UserProfile.find().populate("user_id", "uname email");
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Get Single Profile by ID
exports.getProfileById = async (req, res) => {
  try {
    const profile = await UserProfile.findById(req.params.id).populate("user_id", "uname email");
    if (!profile) return res.status(404).json({ error: "Profile not found" });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Update Profile
exports.updateProfile = async (req, res) => {
  try {
    const profile = await UserProfile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!profile) return res.status(404).json({ error: "Profile not found" });
    res.json(profile);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete Profile
exports.deleteProfile = async (req, res) => {
  try {
    const profile = await UserProfile.findByIdAndDelete(req.params.id);
    if (!profile) return res.status(404).json({ error: "Profile not found" });
    res.json({ message: "Profile deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
