const express = require('express');
const router = express.Router();
const { triggerSos, getActiveSos, resolveSos } = require('../controllers/sosController');
const { auth, authorize } = require('../middleware/auth');

router.post('/', auth, triggerSos);
router.get('/', auth, authorize('warden', 'admin'), getActiveSos);
router.put('/:id/resolve', auth, authorize('warden', 'admin'), resolveSos);

module.exports = router;
