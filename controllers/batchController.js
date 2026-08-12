const Batch = require('../models/Batch');

exports.createBatch = async (req, res) => {
    try {
        const batch = new Batch(req.body);
        const saved = await batch.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getBatches = async (req, res) => {
    try {
        const batches = await Batch.find().populate('mentorId institutionId unlockedCourses');
        res.json(batches);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.assignMentor = async (req, res) => {
    try {
        const { batchId } = req.params;
        const { mentorId } = req.body;
        const batch = await Batch.findByIdAndUpdate(batchId, { mentorId }, { new: true });
        res.json(batch);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.unlockCourse = async (req, res) => {
    try {
        const { batchId } = req.params;
        const { courseId } = req.body;
        const batch = await Batch.findByIdAndUpdate(batchId, { $addToSet: { unlockedCourses: courseId } }, { new: true });
        res.json(batch);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
