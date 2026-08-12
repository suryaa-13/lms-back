const express = require('express');
const router = express.Router();
const assignmentController = require('../controllers/assignmentController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck(['Mentor', 'Admin']), assignmentController.createAssignment);
router.get('/', auth, assignmentController.getAssignments);
router.put('/:id', auth, roleCheck(['Mentor', 'Admin']), assignmentController.updateAssignment);

module.exports = router;
