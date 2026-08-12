const express = require('express');
const router = express.Router();
const studentDashboardController = require('../controllers/studentDashboardController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.get('/', auth, roleCheck(['Student']), studentDashboardController.getStudentDashboard);

module.exports = router;
