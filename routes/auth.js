const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

// @route   POST /api/auth/register
// @desc    Register a user
// @access  Public (in reality maybe restricted to Admin for certain roles)
router.post('/register', authController.register);

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', authController.login);

// @route   GET /api/auth/me
// @desc    Get logged in user
// @access  Private
router.get('/me', auth, authController.me);

// @route   PUT /api/auth/update-profile
// @desc    Update user profile
// @access  Private
router.put('/update-profile', auth, authController.updateProfile);

// @route   PUT /api/auth/change-password
// @desc    Change user password
// @access  Private
router.put('/change-password', auth, authController.changePassword);

// @route   GET /api/auth/mentors
// @desc    Get all mentors
// @access  Admin
router.get('/mentors', auth, authController.getMentors);

// @route   PUT /api/auth/mentors/:id
// @desc    Update a mentor
// @access  Admin
router.put('/mentors/:id', auth, authController.updateMentor);

module.exports = router;
