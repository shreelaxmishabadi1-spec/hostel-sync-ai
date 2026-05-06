const express = require('express');
const router = express.Router();
const { markAttendance, getAttendanceHistory } = require('../controllers/attendanceController');
const { auth } = require('../middleware/auth');

router.post('/', auth, markAttendance);
router.get('/', auth, getAttendanceHistory);

module.exports = router;
