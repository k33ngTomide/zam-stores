const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

// Define routes

// POST /api/users - Register a new user
router.post('/', userController.registerUser);

// POST /api/users/login - Authenticate user
router.post('/login', userController.authUser);

// GET /api/users/profile - Protected route to get user details
router.get('/profile', protect, userController.getUserProfile);

module.exports = router;