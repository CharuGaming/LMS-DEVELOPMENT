const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { syncUser, getMe, verifyUser, deleteUser } = require('../controllers/authController');

// All auth routes require a valid Firebase token
router.post('/sync', verifyToken, syncUser);
router.get('/me', verifyToken, getMe);
router.get('/verify', verifyToken, verifyUser);
router.delete('/me', verifyToken, deleteUser);

module.exports = router;
