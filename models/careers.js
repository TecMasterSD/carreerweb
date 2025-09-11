const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  career_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  title: String,
  description: String,
  domain: String,
  required_skills: [{ type: String }],
  education_path: String,
  expected_salary: Number
});

module.exports = mongoose.model("careers" , careerSchema);