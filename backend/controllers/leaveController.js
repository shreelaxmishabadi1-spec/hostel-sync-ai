const LeaveRequest = require('../models/LeaveRequest');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.createLeaveRequest = async (req, res) => {
  try {
    const { fromDate, toDate, reason } = req.body;
    
    const leave = new LeaveRequest({
      studentId: req.user.userId,
      fromDate,
      toDate,
      reason
    });

    await leave.save();

    // Optionally send email to Warden
    // await transporter.sendMail({
    //   from: process.env.EMAIL_USER,
    //   to: 'warden@example.com',
    //   subject: 'New Leave Request',
    //   text: `A new leave request has been submitted by student ID: ${req.user.userId}`
    // });

    res.status(201).json(leave);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getLeaves = async (req, res) => {
  try {
    if (req.user.role === 'student') {
      const leaves = await LeaveRequest.find({ studentId: req.user.userId }).sort({ createdAt: -1 });
      return res.json(leaves);
    }
    // Warden or Admin can see all
    const leaves = await LeaveRequest.find().populate('studentId', 'name roomNumber').sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, wardenComment } = req.body;

    const leave = await LeaveRequest.findByIdAndUpdate(
      id,
      { status, wardenComment },
      { new: true }
    ).populate('studentId', 'name email');

    if (!leave) return res.status(404).json({ error: 'Leave request not found' });

    // Send email to student
    try {
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: leave.studentId.email,
          subject: `Leave Request ${status.toUpperCase()}`,
          text: `Dear ${leave.studentId.name},\n\nYour leave request from ${new Date(leave.fromDate).toDateString()} to ${new Date(leave.toDate).toDateString()} has been ${status}.\n\nComment: ${wardenComment || 'None'}\n\nHostelSync AI`
        });
      }
    } catch (mailErr) {
      console.error('Failed to send email:', mailErr);
    }

    res.json(leave);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
