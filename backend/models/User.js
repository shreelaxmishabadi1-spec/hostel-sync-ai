const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'warden', 'admin', 'mess_manager'], default: 'student' },
  phone: { type: String },
  roomNumber: { type: String },
  registrationDate: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', UserSchema);
