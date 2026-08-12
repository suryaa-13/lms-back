const express = require('express');
const router = express.Router();
const certificateController = require('../controllers/certificateController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/evaluate/:studentId', auth, roleCheck(['Admin', 'Mentor']), certificateController.evaluateAndGenerate);
router.get('/my', auth, roleCheck(['Student']), certificateController.getMyCertificates);

module.exports = router;
