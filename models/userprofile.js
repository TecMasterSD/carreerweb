const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
  profile_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
  education_level: String,
  interests: String,
  profile_image: String,
  updated_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("userprofile", userProfileSchema);  