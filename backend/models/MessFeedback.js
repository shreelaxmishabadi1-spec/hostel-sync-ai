const mongoose = require('mongoose');

const MessFeedbackSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String },
  sentiment: { type: String, enum: ['positive', 'negative', 'neutral'] }, // Auto-assigned by AI
});

module.exports = mongoose.model('MessFeedback', MessFeedbackSchema);
