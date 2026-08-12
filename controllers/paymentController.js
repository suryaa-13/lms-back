const Payment = require('../models/Payment');

exports.createPayment = async (req, res) => {
    try {
        const payment = new Payment(req.body);
        const saved = await payment.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getPayments = async (req, res) => {
    try {
        const payments = await Payment.find().populate('studentId institutionId');
        res.json(payments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
