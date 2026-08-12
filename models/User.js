const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Admin', 'Mentor', 'Student'], required: true },
    batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
    institutionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Institution' },
    profile: {
        mobile: { type: String, default: '' },
        mobileVerified: { type: Boolean, default: false },
        gender: { type: String, default: '' },
        customerId: { type: String, default: '' },
        personalInfo: { type: String, default: '' },
        educationDetails: { type: String, default: '' },
        skills: { type: String, default: '' },
        projects: { type: String, default: '' },
        achievements: { type: String, default: '' },
        workshops: { type: String, default: '' },
        careerObjective: { type: String, default: '' }
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
