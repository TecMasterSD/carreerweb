const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  feedback_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
  category: String,
  message: String,
  status: String,
  rating: Number,
  submitted_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Feedback", feedbackSchema);
