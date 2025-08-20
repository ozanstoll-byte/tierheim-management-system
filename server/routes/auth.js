const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'tierheim_secret_key';

// Registrierung
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    
    // Passwort hashen
    const hashedPassword = await bcrypt.hash(password, 10);
    
    db.run(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, role],
      function(err) {
        if (err) {
          return res.status(400).json({ error: 'Benutzer existiert bereits' });
        }
        
        const token = jwt.sign({ userId: this.lastID, role }, JWT_SECRET);
        res.json({ token, user: { id: this.lastID, username, email, role } });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server-Fehler' });
  }
});

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  db.get(
    'SELECT * FROM users WHERE username = ?',
    [username],
    async (err, user) => {
      if (err || !user) {
        return res.status(400).json({ error: 'Ungültige Anmeldedaten' });
      }
      
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(400).json({ error: 'Ungültige Anmeldedaten' });
      }
      
      const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET);
      res.json({ 
        token, 
        user: { 
          id: user.id, 
          username: user.username, 
          email: user.email, 
          role: user.role 
        } 
      });
    }
  );
});

module.exports = router;