const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


module.exports = (db) => {
const router = express.Router();


// register (for testing) — create a Technician and Dentist
router.post('/register', async (req, res) => {
const { email, password, role } = req.body;
const hashed = await bcrypt.hash(password, 10);
db.run('INSERT INTO users (email,password,role) VALUES (?,?,?)', [email, hashed, role], function(err) {
if (err) return res.status(400).json({ error: err.message });
res.json({ id: this.lastID });
});
});


// login
router.post('/login', (req, res) => {
const { email, password } = req.body;
db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
if (err) return res.status(500).json({ error: err.message });
if (!user) return res.status(401).json({ error: 'Invalid credentials' });
const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
res.json({ token });
});
});


return router;
};