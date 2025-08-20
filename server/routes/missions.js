const express = require('express');
const db = require('../database');
const auth = require('../middleware/auth');
const router = express.Router();

// Alle Einsätze abrufen
router.get('/', auth, (req, res) => {
  const { status, priority } = req.query;
  let query = `
    SELECT m.*, u.username as driver_name, c.username as creator_name
    FROM missions m
    LEFT JOIN users u ON m.assigned_driver = u.id
    LEFT JOIN users c ON m.created_by = c.id
  `;
  let params = [];
  
  if (status || priority) {
    query += ' WHERE';
    if (status) {
      query += ' m.status = ?';
      params.push(status);
    }
    if (priority) {
      if (status) query += ' AND';
      query += ' m.priority = ?';
      params.push(priority);
    }
  }
  
  query += ' ORDER BY m.created_at DESC';
  
  db.all(query, params, (err, missions) => {
    if (err) {
      return res.status(500).json({ error: 'Datenbankfehler' });
    }
    res.json(missions);
  });
});

// Einsatz erstellen
router.post('/', auth, (req, res) => {
  const { title, description, location, priority, assigned_driver } = req.body;
  
  db.run(
    `INSERT INTO missions (title, description, location, priority, status, assigned_driver, created_by) 
     VALUES (?, ?, ?, ?, 'offen', ?, ?)`,
    [title, description, location, priority, assigned_driver, req.user.userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Fehler beim Erstellen des Einsatzes' });
      }
      
      db.get(
        `SELECT m.*, u.username as driver_name, c.username as creator_name
         FROM missions m
         LEFT JOIN users u ON m.assigned_driver = u.id
         LEFT JOIN users c ON m.created_by = c.id
         WHERE m.id = ?`,
        [this.lastID],
        (err, mission) => {
          if (err) {
            return res.status(500).json({ error: 'Datenbankfehler' });
          }
          res.json(mission);
        }
      );
    }
  );
});

// Einsatz-Status aktualisieren
router.put('/:id/status', auth, (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;
  
  const completed_at = status === 'abgeschlossen' ? new Date().toISOString() : null;
  
  db.run(
    'UPDATE missions SET status = ?, notes = ?, completed_at = ? WHERE id = ?',
    [status, notes, completed_at, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Fehler beim Aktualisieren des Einsatzes' });
      }
      
      db.get(
        `SELECT m.*, u.username as driver_name, c.username as creator_name
         FROM missions m
         LEFT JOIN users u ON m.assigned_driver = u.id
         LEFT JOIN users c ON m.created_by = c.id
         WHERE m.id = ?`,
        [id],
        (err, mission) => {
          if (err) {
            return res.status(500).json({ error: 'Datenbankfehler' });
          }
          res.json(mission);
        }
      );
    }
  );
});

module.exports = router;