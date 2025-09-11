const mongoose = require('mongoose');


const multimediaSchema = new mongoose.Schema({
  media_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  title: String,
  type: String,
  url: String,
  tags: [String],
  transcript: String,
  rating_avg: { type: Number, default: 0 },
  rating_count: { type: Number, default: 0 }
});

module.exports = mongoose.model("multimedia",multimediaSchema)