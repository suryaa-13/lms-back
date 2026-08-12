const MentoringSession = require('../models/MentoringSession');

exports.createSession = async (req, res) => {
    try {
        const session = new MentoringSession({
            ...req.body,
            mentorId: req.user.id
        });
        const saved = await session.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getSessions = async (req, res) => {
    try {
        const query = req.user.role === 'Mentor' ? { mentorId: req.user.id } : {};
        const sessions = await MentoringSession.find(query).populate('batchId');
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
