const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    institutionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Institution' },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
    transactionId: { type: String },
    date: { type: Date, default: Date.now },
    notes: { type: String }
});

module.exports = mongoose.model('Payment', PaymentSchema);
