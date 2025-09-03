const express = require('express');
const multer = require('multer');
const streamifier = require('streamifier');
const cloudinary = require('../utils/cloudinary');
const auth = require('../middleware/authMiddleware');


module.exports = (db) => {
const router = express.Router();
const upload = multer(); // memoryStorage default


router.post('/', auth('Technician'), upload.single('image'), (req, res) => {
const { patientName, patientId, scanType, region } = req.body;
const fileBuffer = req.file.buffer;


const uploadStream = cloudinary.uploader.upload_stream({ folder: 'oralvis_scans' }, (error, result) => {
if (error) return res.status(500).json({ error: error.message });
const imageUrl = result.secure_url;
const uploadDate = new Date().toISOString();
db.run('INSERT INTO scans (patientName,patientId,scanType,region,imageUrl,uploadDate) VALUES (?,?,?,?,?,?)',
[patientName, patientId, scanType, region, imageUrl, uploadDate], function(err) {
if (err) return res.status(500).json({ error: err.message });
res.json({ id: this.lastID });
});
});


streamifier.createReadStream(fileBuffer).pipe(uploadStream);
});


return router;
};