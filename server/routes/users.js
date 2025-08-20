const express = require('express');
const db = require('../database');
const auth = require('../middleware/auth');
const router = express.Router();

// Alle Benutzer abrufen (nur für Admins und zur Auswahl)
router.get('/', auth, (req, res) => {
  const { role } = req.query;
  let query = 'SELECT id, username, email, role, created_at FROM users';
  let params = [];
  
  if (role) {
    query += ' WHERE role = ?';
    params.push(role);
  }
  
  query += ' ORDER BY username';
  
  db.all(query, params, (err, users) => {
    if (err) {
      return res.status(500).json({ error: 'Datenbankfehler' });
    }
    res.json(users);
  });
});

// Fahrer für Einsätze abrufen
router.get('/drivers', auth, (req, res) => {
  db.all(
    'SELECT id, username FROM users WHERE role = "fahrer" ORDER BY username',
    (err, drivers) => {
      if (err) {
        return res.status(500).json({ error: 'Datenbankfehler' });
      }
      res.json(drivers);
    }
  );
});

module.exports = router;