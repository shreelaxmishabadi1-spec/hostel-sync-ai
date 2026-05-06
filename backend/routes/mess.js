const express = require('express');
const router = express.Router();
const { createFeedback, getFeedbackStats } = require('../controllers/messController');
const { auth, authorize } = require('../middleware/auth');

router.post('/', auth, authorize('student'), createFeedback);
router.get('/stats', auth, authorize('mess_manager', 'admin', 'warden'), getFeedbackStats);

module.exports = router;
