const express = require('express');
const router = express.Router();
const { askChatbot } = require('../controllers/chatbotController');
const { auth } = require('../middleware/auth');

router.post('/', auth, askChatbot);

module.exports = router;
