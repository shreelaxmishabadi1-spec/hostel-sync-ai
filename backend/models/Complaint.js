const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, required: true, enum: ['water', 'wifi', 'electricity', 'cleaning', 'other'] },
  description: { type: String, required: true },
  priority: { type: String, enum: ['high', 'medium', 'low'], default: 'low' }, // AI categorized
  status: { type: String, enum: ['pending', 'in-progress', 'resolved'], default: 'pending' },
  images: [{ type: String }],
  resolutionTime: { type: Date },
  resolutionNote: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Complaint', ComplaintSchema);
