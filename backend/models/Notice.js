const mongoose = require('mongoose');

const NoticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetRoles: [{ type: String, enum: ['student', 'warden', 'admin', 'mess_manager'] }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Notice', NoticeSchema);
