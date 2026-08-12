const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const Certificate = require('../models/Certificate');

exports.generateCertificate = async (student, courseOrBatchTitle, type) => {
    return new Promise(async (resolve, reject) => {
        try {
            const doc = new PDFDocument({
                layout: 'landscape',
                size: 'A4',
            });
            
            const certDir = path.join(__dirname, '..', 'public', 'certificates');
            if (!fs.existsSync(certDir)){
                fs.mkdirSync(certDir, { recursive: true });
            }

            const fileName = `certificate_${student._id}_${Date.now()}.pdf`;
            const filePath = path.join(certDir, fileName);

            doc.pipe(fs.createWriteStream(filePath));

            doc.rect(0, 0, doc.page.width, doc.page.height).fill('#fff');
            doc.fontSize(40).fill('#021c27').text('CERTIFICATE OF COMPLETION', { align: 'center' });
            doc.moveDown();
            doc.fontSize(20).text('This is to certify that', { align: 'center' });
            doc.moveDown();
            doc.fontSize(30).fill('#1a73e8').text(student.name, { align: 'center' });
            doc.moveDown();
            doc.fontSize(20).fill('#021c27').text(`has successfully completed the ${type}`, { align: 'center' });
            doc.moveDown();
            doc.fontSize(25).text(courseOrBatchTitle, { align: 'center' });
            
            doc.end();

            // Save to DB
            const certificate = new Certificate({
                studentId: student._id,
                certificateUrl: `/public/certificates/${fileName}`
            });
            await certificate.save();

            resolve(certificate);
        } catch (error) {
            reject(error);
        }
    });
};
