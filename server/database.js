const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'tierheim.db');
const db = new sqlite3.Database(dbPath);

// Tabellen erstellen
db.serialize(() => {
  // Benutzer
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('pfleger', 'fahrer', 'hotliner', 'admin')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Tiere
  db.run(`CREATE TABLE IF NOT EXISTS animals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    species TEXT NOT NULL,
    breed TEXT,
    age INTEGER,
    gender TEXT CHECK(gender IN ('männlich', 'weiblich', 'unbekannt')),
    status TEXT NOT NULL CHECK(status IN ('aufgenommen', 'vermittelt', 'behandlung', 'verstorben')),
    description TEXT,
    medical_notes TEXT,
    intake_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    image_url TEXT,
    microchip TEXT,
    created_by INTEGER,
    FOREIGN KEY (created_by) REFERENCES users (id)
  )`);

  // Einsätze
  db.run(`CREATE TABLE IF NOT EXISTS missions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    location TEXT NOT NULL,
    priority TEXT NOT NULL CHECK(priority IN ('niedrig', 'mittel', 'hoch', 'notfall')),
    status TEXT NOT NULL CHECK(status IN ('offen', 'unterwegs', 'vor_ort', 'abgeschlossen', 'abgebrochen')),
    assigned_driver INTEGER,
    created_by INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME,
    notes TEXT,
    FOREIGN KEY (assigned_driver) REFERENCES users (id),
    FOREIGN KEY (created_by) REFERENCES users (id)
  )`);

  // Hotline-Anrufe
  db.run(`CREATE TABLE IF NOT EXISTS calls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    caller_name TEXT,
    caller_phone TEXT,
    subject TEXT NOT NULL,
    description TEXT,
    priority TEXT NOT NULL CHECK(priority IN ('niedrig', 'mittel', 'hoch', 'notfall')),
    status TEXT NOT NULL CHECK(status IN ('offen', 'bearbeitung', 'abgeschlossen')),
    handled_by INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    resolved_at DATETIME,
    notes TEXT,
    FOREIGN KEY (handled_by) REFERENCES users (id)
  )`);

  // Einsatz-Tiere Verknüpfung
  db.run(`CREATE TABLE IF NOT EXISTS mission_animals (
    mission_id INTEGER,
    animal_id INTEGER,
    PRIMARY KEY (mission_id, animal_id),
    FOREIGN KEY (mission_id) REFERENCES missions (id),
    FOREIGN KEY (animal_id) REFERENCES animals (id)
  )`);
});

module.exports = db;