const express = require('express');
const router = express.Router();
const institutionController = require('../controllers/institutionController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck(['Admin']), institutionController.createInstitution);
router.get('/', auth, roleCheck(['Admin']), institutionController.getInstitutions);
router.put('/:id', auth, roleCheck(['Admin']), institutionController.updateInstitution);

module.exports = router;
