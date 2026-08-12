const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
    issueDate: { type: Date, default: Date.now },
    certificateUrl: { type: String, required: true }
});

module.exports = mongoose.model('Certificate', CertificateSchema);
