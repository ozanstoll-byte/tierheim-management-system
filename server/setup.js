const bcrypt = require('bcryptjs');
const db = require('./database');

// Demo-Benutzer erstellen
const createDemoUsers = async () => {
  const users = [
    { username: 'admin', email: 'admin@tierheim.de', password: 'password', role: 'admin' },
    { username: 'pfleger1', email: 'pfleger1@tierheim.de', password: 'password', role: 'pfleger' },
    { username: 'fahrer1', email: 'fahrer1@tierheim.de', password: 'password', role: 'fahrer' },
    { username: 'hotliner1', email: 'hotliner1@tierheim.de', password: 'password', role: 'hotliner' },
  ];

  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    
    db.run(
      'INSERT OR IGNORE INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [user.username, user.email, hashedPassword, user.role],
      function(err) {
        if (err) {
          console.error(`Fehler beim Erstellen von Benutzer ${user.username}:`, err);
        } else {
          console.log(`Benutzer ${user.username} erstellt (ID: ${this.lastID})`);
        }
      }
    );
  }
};

// Demo-Tiere erstellen
const createDemoAnimals = () => {
  const animals = [
    {
      name: 'Bella',
      species: 'Hund',
      breed: 'Labrador Mix',
      age: 3,
      gender: 'weiblich',
      status: 'aufgenommen',
      description: 'Sehr freundlich und verspielt. Verträgt sich gut mit anderen Hunden.',
      medical_notes: 'Geimpft, gechipt, kastriert',
      microchip: '276001234567890'
    },
    {
      name: 'Max',
      species: 'Katze',
      breed: 'Europäisch Kurzhaar',
      age: 2,
      gender: 'männlich',
      status: 'aufgenommen',
      description: 'Ruhiger Kater, mag es zu kuscheln. Einzelhaltung bevorzugt.',
      medical_notes: 'Geimpft, kastriert',
      microchip: '276001234567891'
    },
    {
      name: 'Luna',
      species: 'Kaninchen',
      breed: 'Zwergkaninchen',
      age: 1,
      gender: 'weiblich',
      status: 'vermittelt',
      description: 'Sehr zutraulich und neugierig.',
      medical_notes: 'Gesund, geimpft',
      microchip: null
    }
  ];

  animals.forEach(animal => {
    db.run(
      `INSERT OR IGNORE INTO animals (name, species, breed, age, gender, status, description, medical_notes, microchip, created_by) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      [animal.name, animal.species, animal.breed, animal.age, animal.gender, animal.status, animal.description, animal.medical_notes, animal.microchip],
      function(err) {
        if (err) {
          console.error(`Fehler beim Erstellen von Tier ${animal.name}:`, err);
        } else {
          console.log(`Tier ${animal.name} erstellt (ID: ${this.lastID})`);
        }
      }
    );
  });
};

// Demo-Einsätze erstellen
const createDemoMissions = () => {
  const missions = [
    {
      title: 'Katzenrettung Hauptstraße',
      description: 'Katze sitzt seit 2 Tagen auf Baum fest, ca. 8m hoch',
      location: 'Hauptstraße 123, 12345 Musterstadt',
      priority: 'mittel',
      status: 'offen',
      assigned_driver: 3,
      created_by: 4
    },
    {
      title: 'Verletzte Taube Stadtpark',
      description: 'Taube mit gebrochenem Flügel gefunden',
      location: 'Stadtpark, Nähe Spielplatz',
      priority: 'hoch',
      status: 'unterwegs',
      assigned_driver: 3,
      created_by: 4
    }
  ];

  missions.forEach(mission => {
    db.run(
      `INSERT OR IGNORE INTO missions (title, description, location, priority, status, assigned_driver, created_by) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [mission.title, mission.description, mission.location, mission.priority, mission.status, mission.assigned_driver, mission.created_by],
      function(err) {
        if (err) {
          console.error(`Fehler beim Erstellen von Einsatz ${mission.title}:`, err);
        } else {
          console.log(`Einsatz ${mission.title} erstellt (ID: ${this.lastID})`);
        }
      }
    );
  });
};

// Demo-Anrufe erstellen
const createDemoCalls = () => {
  const calls = [
    {
      caller_name: 'Maria Schmidt',
      caller_phone: '0123-456789',
      subject: 'Fundtier - Hund entlaufen',
      description: 'Habe einen herrenlosen Hund gefunden, läuft seit Stunden in der Nachbarschaft herum',
      priority: 'mittel',
      status: 'offen',
      handled_by: 4
    },
    {
      caller_name: 'Thomas Müller',
      caller_phone: '0987-654321',
      subject: 'Wildtier in Not',
      description: 'Igel mit Verletzung im Garten gefunden',
      priority: 'hoch',
      status: 'bearbeitung',
      handled_by: 4
    }
  ];

  calls.forEach(call => {
    db.run(
      `INSERT OR IGNORE INTO calls (caller_name, caller_phone, subject, description, priority, status, handled_by) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [call.caller_name, call.caller_phone, call.subject, call.description, call.priority, call.status, call.handled_by],
      function(err) {
        if (err) {
          console.error(`Fehler beim Erstellen von Anruf ${call.subject}:`, err);
        } else {
          console.log(`Anruf ${call.subject} erstellt (ID: ${this.lastID})`);
        }
      }
    );
  });
};

// Setup ausführen
console.log('Erstelle Demo-Daten...');

setTimeout(() => {
  createDemoUsers();
  
  setTimeout(() => {
    createDemoAnimals();
    createDemoMissions();
    createDemoCalls();
    
    console.log('Demo-Daten erfolgreich erstellt!');
    console.log('\nDemo-Zugänge:');
    console.log('Admin: admin / password');
    console.log('Pfleger: pfleger1 / password');
    console.log('Fahrer: fahrer1 / password');
    console.log('Hotliner: hotliner1 / password');
  }, 1000);
}, 1000);