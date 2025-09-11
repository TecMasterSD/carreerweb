const mongoose = require('mongoose');

const quizQuestionSchema = new mongoose.Schema({
  question_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  question_text: String,
  type: String,
  options: [String],
  correct_answer: String,
  weightage: Number
});

module.exports = mongoose.model('quizQuestion',quizQuestionSchema);