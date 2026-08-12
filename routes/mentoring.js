const express = require('express');
const router = express.Router();
const mentoringController = require('../controllers/mentoringController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck(['Mentor', 'Admin']), mentoringController.createSession);
router.get('/', auth, mentoringController.getSessions);

module.exports = router;
