const express = require('express');
const router = express.Router();
const { createLeaveRequest, getLeaves, updateLeaveStatus } = require('../controllers/leaveController');
const { auth, authorize } = require('../middleware/auth');

router.post('/', auth, authorize('student'), createLeaveRequest);
router.get('/', auth, getLeaves);
router.put('/:id', auth, authorize('warden', 'admin'), updateLeaveStatus);

module.exports = router;
