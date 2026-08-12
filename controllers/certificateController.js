const Certificate = require('../models/Certificate');
const User = require('../models/User');
const Attendance = require('../models/Attendance');
const Submission = require('../models/Submission');
const certificateService = require('../services/certificateService');

exports.evaluateAndGenerate = async (req, res) => {
    try {
        // Mock evaluation logic
        // 1. Get student
        const studentId = req.params.studentId;
        const student = await User.findById(studentId);
        if(!student) return res.status(404).json({ msg: 'Student not found' });

        // 2. Check attendance (e.g., >80%)
        // const attendance = await Attendance.find({ studentId });
        
        // 3. Check assignments (all passed)
        // const submissions = await Submission.find({ studentId });

        // Generate certificate
        const cert = await certificateService.generateCertificate(student, "Full Stack Web Development Program", "Batch");
        
        res.json({ message: 'Certificate generated successfully', certificate: cert });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMyCertificates = async (req, res) => {
    try {
        const certificates = await Certificate.find({ studentId: req.user.id });
        res.json(certificates);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
