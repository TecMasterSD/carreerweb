const mongoose = require('mongoose')


const userSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  name: { type: String, required: true },
  email: { type: String, unique: true },
  password: {type: String, unique: true},
  role: { type: String },
  passwordToken: {type: String, default: null}
});

module.exports = mongoose.model("Users" , userSchema)