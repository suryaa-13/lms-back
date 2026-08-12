const express = require('express');
const router = express.Router();
const batchController = require('../controllers/batchController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck(['Admin']), batchController.createBatch);
router.get('/', auth, auth, batchController.getBatches);
router.put('/:batchId/mentor', auth, roleCheck(['Admin']), batchController.assignMentor);
router.put('/:batchId/unlock', auth, roleCheck(['Admin']), batchController.unlockCourse);

module.exports = router;
