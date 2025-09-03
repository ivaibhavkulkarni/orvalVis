const express = require('express');
const auth = require('../middleware/authMiddleware');
module.exports = (db) => {
const router = express.Router();


router.get('/', auth('Dentist'), (req, res) => {
db.all('SELECT * FROM scans ORDER BY uploadDate DESC', (err, rows) => {
if (err) return res.status(500).json({ error: err.message });
res.json(rows);
});
});


return router;
};