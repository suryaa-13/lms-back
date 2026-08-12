const mongoose = require('mongoose');

const MentoringSessionSchema = new mongoose.Schema({
    mentorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
    topic: { type: String, required: true },
    date: { type: Date, required: true },
    meetingLink: { type: String },
    notes: { type: String }
});

module.exports = mongoose.model('MentoringSession', MentoringSessionSchema);
