const express = require('express');
const db = require('../database');
const auth = require('../middleware/auth');
const router = express.Router();

// Alle Anrufe abrufen
router.get('/', auth, (req, res) => {
  const { status, priority } = req.query;
  let query = `
    SELECT c.*, u.username as handler_name
    FROM calls c
    LEFT JOIN users u ON c.handled_by = u.id
  `;
  let params = [];
  
  if (status || priority) {
    query += ' WHERE';
    if (status) {
      query += ' c.status = ?';
      params.push(status);
    }
    if (priority) {
      if (status) query += ' AND';
      query += ' c.priority = ?';
      params.push(priority);
    }
  }
  
  query += ' ORDER BY c.created_at DESC';
  
  db.all(query, params, (err, calls) => {
    if (err) {
      return res.status(500).json({ error: 'Datenbankfehler' });
    }
    res.json(calls);
  });
});

// Anruf erstellen
router.post('/', auth, (req, res) => {
  const { caller_name, caller_phone, subject, description, priority } = req.body;
  
  db.run(
    `INSERT INTO calls (caller_name, caller_phone, subject, description, priority, status, handled_by) 
     VALUES (?, ?, ?, ?, ?, 'offen', ?)`,
    [caller_name, caller_phone, subject, description, priority, req.user.userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Fehler beim Erstellen des Anrufs' });
      }
      
      db.get(
        `SELECT c.*, u.username as handler_name
         FROM calls c
         LEFT JOIN users u ON c.handled_by = u.id
         WHERE c.id = ?`,
        [this.lastID],
        (err, call) => {
          if (err) {
            return res.status(500).json({ error: 'Datenbankfehler' });
          }
          res.json(call);
        }
      );
    }
  );
});

// Anruf-Status aktualisieren
router.put('/:id', auth, (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;
  
  const resolved_at = status === 'abgeschlossen' ? new Date().toISOString() : null;
  
  db.run(
    'UPDATE calls SET status = ?, notes = ?, resolved_at = ? WHERE id = ?',
    [status, notes, resolved_at, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Fehler beim Aktualisieren des Anrufs' });
      }
      
      db.get(
        `SELECT c.*, u.username as handler_name
         FROM calls c
         LEFT JOIN users u ON c.handled_by = u.id
         WHERE c.id = ?`,
        [id],
        (err, call) => {
          if (err) {
            return res.status(500).json({ error: 'Datenbankfehler' });
          }
          res.json(call);
        }
      );
    }
  );
});

module.exports = router;