const Submission = require('../models/Submission');

exports.submitAssignment = async (req, res) => {
    try {
        const submission = new Submission({
            assignmentId: req.body.assignmentId,
            studentId: req.user.id,
            contentUrl: req.body.contentUrl
        });
        const saved = await submission.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.gradeSubmission = async (req, res) => {
    try {
        const { id } = req.params;
        const { grade, feedback } = req.body;
        const updated = await Submission.findByIdAndUpdate(id, { grade, feedback, status: 'graded' }, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
