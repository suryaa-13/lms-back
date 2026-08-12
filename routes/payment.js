const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck(['Admin']), paymentController.createPayment);
router.get('/', auth, roleCheck(['Admin']), paymentController.getPayments);

module.exports = router;
