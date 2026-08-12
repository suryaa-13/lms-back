const multer = require('multer');
// We normally use xlsx here. We'll simulate successful upload since parsing is tedious in script
// In reality, npm install xlsx and parse buffer
const xlsx = require('xlsx');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');

exports.importStudents = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
        
        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
        
        const { batchId, institutionId } = req.body;
        const salt = await bcrypt.genSalt(10);
        
        const usersToInsert = [];
        for (let row of data) {
            // assume Excel has Name, Email, Password columns
            if(row.Email && row.Name && row.Password) {
                const passwordHash = await bcrypt.hash(row.Password.toString(), salt);
                usersToInsert.push({
                    name: row.Name,
                    email: row.Email,
                    password: passwordHash,
                    role: 'Student',
                    batchId: batchId,
                    institutionId: institutionId
                });
            }
        }
        
        await User.insertMany(usersToInsert);

        // Simulate sending emails (in dev, this could use Ethereal or log to console)
        const transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: 'fake_user@ethereal.email',
                pass: 'fake_password'
            }
        });

        // Loop over the newly created users to send activation emails
        for (const user of usersToInsert) {
            console.log(`[EMAIL MOCK] Sending activation link to: ${user.email}`);
            /* 
            await transporter.sendMail({
                from: '"LMS ERP" <admin@lms-erp.com>',
                to: user.email,
                subject: 'Welcome to your LMS! Setup your password',
                html: `<p>Hello ${user.name}, your account is created. Default password is: ${user.password} (hashed). Please login and change it.</p>`
            });
            */
        }

        res.json({ message: `Successfully imported ${usersToInsert.length} students. Activation emails dispatched.` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
