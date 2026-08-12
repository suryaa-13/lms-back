const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck(['Mentor', 'Admin']), attendanceController.markAttendance);
router.get('/', auth, attendanceController.getAttendance);

module.exports = router;
