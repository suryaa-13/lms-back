const mongoose = require('mongoose');

const BatchSchema = new mongoose.Schema({
    name: { type: String, required: true },
    institutionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Institution', required: true },
    startDate: { type: Date },
    endDate: { type: Date },
    mentorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    unlockedCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Batch', BatchSchema);
