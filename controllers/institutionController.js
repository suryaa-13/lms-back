const Institution = require('../models/Institution');

exports.createInstitution = async (req, res) => {
    try {
        const { name, details } = req.body;
        const newInstitution = new Institution({ name, details });
        const saved = await newInstitution.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getInstitutions = async (req, res) => {
    try {
        const institutions = await Institution.find();
        res.json(institutions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateInstitution = async (req, res) => {
    try {
        const { name, details } = req.body;
        const updated = await Institution.findByIdAndUpdate(
            req.params.id, 
            { name, details }, 
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
