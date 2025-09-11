const mongoose  = require('mongoose');

const successStorySchema = new mongoose.Schema({
  story_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  rname: String,
  domain: String,
  story_text: String,
  image_url: String,
  submitted_by: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
  approved_by: { type: mongoose.Schema.Types.ObjectId, ref: "Admins" },
  approved_at: Date
});

module.exports = mongoose.model('successStory',successStorySchema)