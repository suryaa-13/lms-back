const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck(['Admin']), courseController.createCourse);
router.get('/', auth, courseController.getCourses);

module.exports = router;
