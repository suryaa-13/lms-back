const Attendance = require('../models/Attendance');

exports.markAttendance = async (req, res) => {
    try {
        const { batchId, records, date } = req.body; // records: [{ studentId, status }]
        
        const attendanceDocs = records.map(r => ({
            batchId,
            studentId: r.studentId,
            date: new Date(date),
            status: r.status
        }));
        
        await Attendance.insertMany(attendanceDocs);
        res.json({ message: 'Attendance marked successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAttendance = async (req, res) => {
    try {
        const { batchId, studentId } = req.query;
        let query = {};
        if (batchId) query.batchId = batchId;
        if (studentId) query.studentId = studentId;
        const records = await Attendance.find(query);
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
