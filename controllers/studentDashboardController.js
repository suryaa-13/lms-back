const Course = require('../models/Course');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Attendance = require('../models/Attendance');
const Certificate = require('../models/Certificate');

exports.getStudentDashboard = async (req, res) => {
    try {
        const studentId = req.user.id;
        
        // In a real app, you'd filter courses/assignments by the student's batch
        const courses = await Course.find();
        const assignments = await Assignment.find();
        const submissions = await Submission.find({ studentId });
        const certificates = await Certificate.find({ studentId });
        
        // Mock attendance calculation for now
        const overallAttendance = 85; 

        res.json({
            courses,
            assignments,
            submissions,
            certificates,
            overallAttendance
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
