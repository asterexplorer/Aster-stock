const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'asterstock.db');
const db = new Database(dbPath);

// Initialize Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    stock INTEGER DEFAULT 0,
    emoji TEXT DEFAULT '📦'
  );

  CREATE TABLE IF NOT EXISTS bills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customerName TEXT,
    subtotal REAL,
    tax REAL,
    total REAL,
    paymentMethod TEXT,
    items JSON,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);
// For bills, I'm storing items as a JSON string to keep it simple and avoid 2 tables for this demo.
// SQLite supports JSON.

module.exports = db;
