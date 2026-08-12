const Course = require('../models/Course');
const Batch = require('../models/Batch');

exports.createCourse = async (req, res) => {
    try {
        const course = new Course(req.body);
        const saved = await course.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCourses = async (req, res) => {
    try {
        if (req.user.role === 'Admin') {
            const courses = await Course.find();
            return res.json(courses);
        }
        
        // Mentors and Students only see unlocked courses for their batch
        // Fetch user's batch, etc. (Simplification: fetch based on user's batchId which we would set during import)
        // Let's assume req.user.batchId is available or we find it
        const User = require('../models/User');
        const user = await User.findById(req.user.id);
        
        let batch;
        if (req.user.role === 'Student') {
            batch = await Batch.findById(user.batchId);
        } else if (req.user.role === 'Mentor') {
            batch = await Batch.findOne({ mentorId: user._id });
        }
        
        if (!batch) return res.json([]);
        const courses = await Course.find({ _id: { $in: batch.unlockedCourses } });
        res.json(courses);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
