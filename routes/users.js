const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

router.get('/', authenticate, authorizeAdmin, userController.getAllUsers);
router.post('/register', authenticate, authorizeAdmin, userController.registerUser);
router.post('/login', userController.loginUser);

module.exports = router;