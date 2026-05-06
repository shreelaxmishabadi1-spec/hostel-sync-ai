const express = require('express');
const router = express.Router();
const { createComplaint, getComplaints, updateComplaint } = require('../controllers/complaintController');
const { auth, authorize } = require('../middleware/auth');

router.post('/', auth, authorize('student'), createComplaint);
router.get('/', auth, getComplaints);
router.put('/:id', auth, authorize('warden', 'admin'), updateComplaint);

module.exports = router;
