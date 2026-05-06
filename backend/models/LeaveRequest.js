const mongoose = require('mongoose');

const LeaveRequestSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fromDate: { type: Date, required: true },
  toDate: { type: Date, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  wardenComment: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('LeaveRequest', LeaveRequestSchema);
