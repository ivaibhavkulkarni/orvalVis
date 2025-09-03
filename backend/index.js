require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ DB connection (single source of truth)
const dbFile = path.join(__dirname, 'db', 'tables.db');
const db = new sqlite3.Database(dbFile, (err) => {
  if (err) {
    console.error('❌ Failed to connect to database:', err.message);
  } else {
    console.log('✅ Connected to SQLite database');
  }
});

// ✅ Create tables
const createTables = require('./utils/createTables');
createTables(db);

// ✅ Routes
app.use('/auth', require('./routes/auth')(db));
app.use('/upload', require('./routes/upload')(db));
app.use('/scans', require('./routes/scans')(db));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
