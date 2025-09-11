const mongoose= require('mongoose');

const resourceSchema = new mongoose.Schema({
  resource_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  title: String,
  category: String,
  description: String,
  file_url: String,
  tag: String,
  views_count: { type: Number, default: 0 },
  created_by: { type: mongoose.Schema.Types.ObjectId, ref: "Users" }
});
module.exports = mongoose.model("Resources", resourceSchema);
