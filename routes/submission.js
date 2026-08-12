const express = require('express');
const router = express.Router();
const submissionController = require('../controllers/submissionController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck(['Student']), submissionController.submitAssignment);
router.put('/:id/grade', auth, roleCheck(['Mentor']), submissionController.gradeSubmission);

module.exports = router;
