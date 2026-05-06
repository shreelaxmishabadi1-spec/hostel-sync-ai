const SosAlert = require('../models/SosAlert');
const User = require('../models/User');
const axios = require('axios');

exports.triggerSos = async (req, res) => {
  try {
    const { lat, lng } = req.body;
    
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const alert = new SosAlert({
      studentId: req.user.userId,
      location: { lat, lng }
    });
    await alert.save();

    // Telegram Bot API Integration
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
    
    if (botToken && chatId) {
      try {
        const message = `🚨 EMERGENCY SOS 🚨\nStudent: ${user.name}\nRoom: ${user.roomNumber || 'N/A'}\nPhone: ${user.phone || 'N/A'}\nLocation: https://www.google.com/maps?q=${lat},${lng}`;
        await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          chat_id: chatId,
          text: message
        });
      } catch (telegramErr) {
        console.error('Failed to send Telegram alert:', telegramErr.message);
      }
    }

    res.status(201).json({ message: 'SOS triggered successfully', alert });
  } catch (err) {
    res.status(500).json({ error: 'Server error triggering SOS' });
  }
};

exports.getActiveSos = async (req, res) => {
  try {
    const alerts = await SosAlert.find({ status: 'active' }).populate('studentId', 'name roomNumber phone');
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.resolveSos = async (req, res) => {
  try {
    const { id } = req.params;
    const alert = await SosAlert.findByIdAndUpdate(id, { status: 'resolved' }, { new: true });
    res.json(alert);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
