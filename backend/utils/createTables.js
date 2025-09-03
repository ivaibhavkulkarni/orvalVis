// backend/utils/createTables.js
module.exports = (db) => {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS scans (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        patientName TEXT,
        patientId TEXT,
        scanType TEXT,
        region TEXT,
        filePath TEXT,
        uploadedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("✅ Tables ensured/created successfully");
  });
};
