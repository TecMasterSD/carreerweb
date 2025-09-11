const mongoose = require('mongoose')


const userSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  uname: String,
  email: { type: String, unique: true },
  password_hash: String,
  role: { type: String, enum: ["student", "graduate", "professional"] }
});

module.exports = mongoose.model("Users" , userSchema)