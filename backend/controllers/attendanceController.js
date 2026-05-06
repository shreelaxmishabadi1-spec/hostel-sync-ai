const Attendance = require('../models/Attendance');
const User = require('../models/User');

exports.markAttendance = async (req, res) => {
  try {
    const { type } = req.body; // 'entry' or 'exit'
    
    // Check late entry (e.g. after 10 PM)
    const now = new Date();
    const currentHour = now.getHours();
    const isLate = type === 'entry' && (currentHour >= 22 || currentHour < 5);

    const timeString = now.toTimeString().split(' ')[0].substring(0, 5); // HH:MM

    const attendance = new Attendance({
      studentId: req.user.userId,
      date: new Date(now.setHours(0,0,0,0)),
      time: timeString,
      type,
      isLate
    });

    await attendance.save();

    // If late, ideally trigger email to parents/warden here...

    res.status(201).json({ message: `Successfully marked ${type}`, attendance });
  } catch (err) {
    res.status(500).json({ error: 'Server error marking attendance' });
  }
};

exports.getAttendanceHistory = async (req, res) => {
  try {
    if (req.user.role === 'student') {
      const history = await Attendance.find({ studentId: req.user.userId }).sort({ date: -1, time: -1 });
      return res.json(history);
    }
    // Warden/Admin
    const history = await Attendance.find().populate('studentId', 'name roomNumber').sort({ date: -1, time: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
