const mongoose = require('mongoose');


const adminSchema = new mongoose.Schema({
  admin_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  name: String,
  email: { type: String, unique: true },
  password_hash: String
});

module.exports = mongoose.model("admin",adminSchema);