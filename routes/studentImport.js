const express = require('express');
const router = express.Router();
const multer = require('multer');
const studentImportController = require('../controllers/studentImportController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/', auth, roleCheck(['Admin']), upload.single('file'), studentImportController.importStudents);

module.exports = router;
