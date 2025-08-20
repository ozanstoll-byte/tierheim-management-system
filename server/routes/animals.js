const express = require('express');
const db = require('../database');
const auth = require('../middleware/auth');
const router = express.Router();

// Alle Tiere abrufen
router.get('/', auth, (req, res) => {
  const { status, species } = req.query;
  let query = 'SELECT * FROM animals';
  let params = [];
  
  if (status || species) {
    query += ' WHERE';
    if (status) {
      query += ' status = ?';
      params.push(status);
    }
    if (species) {
      if (status) query += ' AND';
      query += ' species = ?';
      params.push(species);
    }
  }
  
  query += ' ORDER BY intake_date DESC';
  
  db.all(query, params, (err, animals) => {
    if (err) {
      return res.status(500).json({ error: 'Datenbankfehler' });
    }
    res.json(animals);
  });
});

// Tier erstellen
router.post('/', auth, (req, res) => {
  const { name, species, breed, age, gender, description, medical_notes, microchip } = req.body;
  
  db.run(
    `INSERT INTO animals (name, species, breed, age, gender, status, description, medical_notes, microchip, created_by) 
     VALUES (?, ?, ?, ?, ?, 'aufgenommen', ?, ?, ?, ?)`,
    [name, species, breed, age, gender, description, medical_notes, microchip, req.user.userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Fehler beim Erstellen des Tiers' });
      }
      
      db.get('SELECT * FROM animals WHERE id = ?', [this.lastID], (err, animal) => {
        if (err) {
          return res.status(500).json({ error: 'Datenbankfehler' });
        }
        res.json(animal);
      });
    }
  );
});

// Tier aktualisieren
router.put('/:id', auth, (req, res) => {
  const { id } = req.params;
  const { name, species, breed, age, gender, status, description, medical_notes, microchip } = req.body;
  
  db.run(
    `UPDATE animals SET name = ?, species = ?, breed = ?, age = ?, gender = ?, 
     status = ?, description = ?, medical_notes = ?, microchip = ? WHERE id = ?`,
    [name, species, breed, age, gender, status, description, medical_notes, microchip, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Fehler beim Aktualisieren des Tiers' });
      }
      
      db.get('SELECT * FROM animals WHERE id = ?', [id], (err, animal) => {
        if (err) {
          return res.status(500).json({ error: 'Datenbankfehler' });
        }
        res.json(animal);
      });
    }
  );
});

module.exports = router;