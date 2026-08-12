const User = require('../models/User');
const Batch = require('../models/Batch');
const Institution = require('../models/Institution');
const Payment = require('../models/Payment');
const Attendance = require('../models/Attendance');
const Submission = require('../models/Submission');
const mongoose = require('mongoose');

// Admin: High-level Dashboard Stats
exports.getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'Student' });
        const totalMentors = await User.countDocuments({ role: 'Mentor' });
        const totalBatches = await Batch.countDocuments();
        const totalInstitutions = await Institution.countDocuments();
        
        const payments = await Payment.find({ status: 'completed' });
        const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);

        res.json({
            totalStudents,
            totalMentors,
            totalBatches,
            totalInstitutions,
            totalRevenue
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Admin: Advanced Reports (Attendance & Performance)
exports.getAdvancedReports = async (req, res) => {
    try {
        // 1. Attendance Trends (Daily)
        const attendanceTrendsRaw = await Attendance.aggregate([
            {
                $group: {
                    _id: { 
                        date: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
                        status: "$status"
                    },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id.date": 1 } }
        ]);

        // Reshape attendance data: { date: '2026-08-01', present: 10, absent: 2 }
        const attendanceMap = {};
        attendanceTrendsRaw.forEach(record => {
            const date = record._id.date;
            if (!attendanceMap[date]) {
                attendanceMap[date] = { date, Present: 0, Absent: 0, Late: 0 };
            }
            attendanceMap[date][record._id.status] = record.count;
        });
        const attendanceTrends = Object.values(attendanceMap);

        // 2. Batch-wise Performance (Average Grade per Batch)
        const batchPerformance = await Submission.aggregate([
            { $match: { status: 'graded', grade: { $exists: true } } },
            { 
                $lookup: {
                    from: 'users',
                    localField: 'studentId',
                    foreignField: '_id',
                    as: 'student'
                }
            },
            { $unwind: "$student" },
            {
                $lookup: {
                    from: 'batches',
                    localField: 'student.batchId',
                    foreignField: '_id',
                    as: 'batch'
                }
            },
            { $unwind: "$batch" },
            {
                $group: {
                    _id: "$batch.name",
                    averageGrade: { $avg: "$grade" },
                    submissionsCount: { $sum: 1 }
                }
            },
            {
                $project: {
                    batchName: "$_id",
                    averageGrade: { $round: ["$averageGrade", 2] },
                    submissionsCount: 1,
                    _id: 0
                }
            },
            { $sort: { averageGrade: -1 } }
        ]);

        res.json({
            attendanceTrends,
            batchPerformance
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Mentor: Specific Stats for their batches
exports.getMentorStats = async (req, res) => {
    try {
        const mentorId = req.user.id;
        
        // Find batches assigned to this mentor
        const batches = await Batch.find({ mentorId });
        const batchIds = batches.map(b => b._id);

        // Find students in these batches
        const totalStudents = await User.countDocuments({ role: 'Student', batchId: { $in: batchIds } });
        
        // Submissions to grade for these students
        const students = await User.find({ role: 'Student', batchId: { $in: batchIds } }).select('_id');
        const studentIds = students.map(s => s._id);

        const pendingSubmissions = await Submission.countDocuments({ studentId: { $in: studentIds }, status: 'pending' });

        res.json({
            totalBatchesAssigned: batches.length,
            totalStudents,
            pendingSubmissions
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
