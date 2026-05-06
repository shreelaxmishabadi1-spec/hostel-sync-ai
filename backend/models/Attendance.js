const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true }, // Store just the date portion
  time: { type: String, required: true }, // Store time, e.g., "14:30"
  type: { type: String, enum: ['entry', 'exit'], required: true },
  isLate: { type: Boolean, default: false },
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
