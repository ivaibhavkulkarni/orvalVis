const jwt = require('jsonwebtoken');
module.exports = (requiredRole) => (req, res, next) => {
const auth = req.headers.authorization;
if (!auth) return res.status(401).json({ error: 'No token' });
const token = auth.split(' ')[1];
try {
const payload = jwt.verify(token, process.env.JWT_SECRET);
if (requiredRole && payload.role !== requiredRole) return res.status(403).json({ error: 'Forbidden' });
req.user = payload;
next();
} catch (e) {
res.status(401).json({ error: 'Invalid token' });
}
};