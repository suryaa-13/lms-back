const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();

// Connect Database
connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/institutions', require('./routes/institution'));
app.use('/api/batches', require('./routes/batch'));
app.use('/api/courses', require('./routes/course'));
app.use('/api/import-students', require('./routes/studentImport'));
app.use('/api/assignments', require('./routes/assignment'));
app.use('/api/submissions', require('./routes/submission'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/certificates', require('./routes/certificate'));
app.use('/api/payments', require('./routes/payment'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/mentoring', require('./routes/mentoring'));
app.use('/api/student-dashboard', require('./routes/studentDashboard'));

// Serve static files (certificates)
app.use('/public', express.static(path.join(__dirname, 'public')));

// Basic Route
app.get('/', (req, res) => res.send('API Running'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
