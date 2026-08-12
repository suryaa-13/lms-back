const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

// Admin Analytics
router.get('/stats', auth, roleCheck(['Admin']), analyticsController.getDashboardStats);
router.get('/reports', auth, roleCheck(['Admin']), analyticsController.getAdvancedReports);

// Mentor Analytics
router.get('/mentor-stats', auth, roleCheck(['Mentor']), analyticsController.getMentorStats);

module.exports = router;
