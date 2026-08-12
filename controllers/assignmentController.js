const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');

exports.createAssignment = async (req, res) => {
    try {
        const assignment = new Assignment({ ...req.body, createdBy: req.user.id });
        const saved = await assignment.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAssignments = async (req, res) => {
    try {
        const { courseId, batchId } = req.query;
        let query = {};
        if (courseId) query.courseId = courseId;
        if (batchId) query.batchId = batchId;
        
        // Also allow mentor to see all their created assignments if they want, or assignments for their batches
        const assignments = await Assignment.find(query).populate('batchId courseId');
        res.json(assignments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateAssignment = async (req, res) => {
    try {
        const updated = await Assignment.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
