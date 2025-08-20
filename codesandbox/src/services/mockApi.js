// Mock-Daten für die Demo
const mockUsers = [
  { id: 1, username: 'admin', password: 'password', role: 'admin', email: 'admin@tierheim.de' },
  { id: 2, username: 'pfleger1', password: 'password', role: 'pfleger', email: 'pfleger1@tierheim.de' },
  { id: 3, username: 'fahrer1', password: 'password', role: 'fahrer', email: 'fahrer1@tierheim.de' },
  { id: 4, username: 'hotliner1', password: 'password', role: 'hotliner', email: 'hotliner1@tierheim.de' },
];

let mockAnimals = [
  {
    id: 1,
    name: 'Bella',
    species: 'Hund',
    breed: 'Labrador Mix',
    age: 3,
    gender: 'weiblich',
    status: 'aufgenommen',
    description: 'Sehr freundlich und verspielt. Verträgt sich gut mit anderen Hunden.',
    medical_notes: 'Geimpft, gechipt, kastriert',
    microchip: '276001234567890',
    intake_date: '2024-01-15T10:00:00Z',
    created_by: 2
  },
  {
    id: 2,
    name: 'Max',
    species: 'Katze',
    breed: 'Europäisch Kurzhaar',
    age: 2,
    gender: 'männlich',
    status: 'aufgenommen',
    description: 'Ruhiger Kater, mag es zu kuscheln. Einzelhaltung bevorzugt.',
    medical_notes: 'Geimpft, kastriert',
    microchip: '276001234567891',
    intake_date: '2024-02-01T14:30:00Z',
    created_by: 2
  },
  {
    id: 3,
    name: 'Luna',
    species: 'Kaninchen',
    breed: 'Zwergkaninchen',
    age: 1,
    gender: 'weiblich',
    status: 'vermittelt',
    description: 'Sehr zutraulich und neugierig.',
    medical_notes: 'Gesund, geimpft',
    microchip: null,
    intake_date: '2024-01-20T09:15:00Z',
    created_by: 2
  }
];

let mockMissions = [
  {
    id: 1,
    title: 'Katzenrettung Hauptstraße',
    description: 'Katze sitzt seit 2 Tagen auf Baum fest, ca. 8m hoch',
    location: 'Hauptstraße 123, 12345 Musterstadt',
    priority: 'mittel',
    status: 'offen',
    assigned_driver: 3,
    driver_name: 'fahrer1',
    created_by: 4,
    creator_name: 'hotliner1',
    created_at: '2024-02-15T08:30:00Z',
    notes: null
  },
  {
    id: 2,
    title: 'Verletzte Taube Stadtpark',
    description: 'Taube mit gebrochenem Flügel gefunden',
    location: 'Stadtpark, Nähe Spielplatz',
    priority: 'hoch',
    status: 'unterwegs',
    assigned_driver: 3,
    driver_name: 'fahrer1',
    created_by: 4,
    creator_name: 'hotliner1',
    created_at: '2024-02-15T10:15:00Z',
    notes: 'Transportbox mitgenommen'
  }
];

let mockCalls = [
  {
    id: 1,
    caller_name: 'Maria Schmidt',
    caller_phone: '0123-456789',
    subject: 'Fundtier - Hund entlaufen',
    description: 'Habe einen herrenlosen Hund gefunden, läuft seit Stunden in der Nachbarschaft herum',
    priority: 'mittel',
    status: 'offen',
    handled_by: 4,
    handler_name: 'hotliner1',
    created_at: '2024-02-15T09:00:00Z',
    notes: null
  },
  {
    id: 2,
    caller_name: 'Thomas Müller',
    caller_phone: '0987-654321',
    subject: 'Wildtier in Not',
    description: 'Igel mit Verletzung im Garten gefunden',
    priority: 'hoch',
    status: 'bearbeitung',
    handled_by: 4,
    handler_name: 'hotliner1',
    created_at: '2024-02-15T11:30:00Z',
    notes: 'Einsatz wurde erstellt'
  }
];

let nextId = {
  animals: 4,
  missions: 3,
  calls: 3
};

export const mockApi = {
  // Auth
  login: (username, password) => {
    const user = mockUsers.find(u => u.username === username && u.password === password);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  },

  // Animals
  getAnimals: (filters = {}) => {
    let filtered = [...mockAnimals];
    if (filters.status) {
      filtered = filtered.filter(animal => animal.status === filters.status);
    }
    if (filters.species) {
      filtered = filtered.filter(animal => animal.species === filters.species);
    }
    return filtered.sort((a, b) => new Date(b.intake_date) - new Date(a.intake_date));
  },

  getAnimal: (id) => {
    return mockAnimals.find(animal => animal.id === parseInt(id));
  },

  createAnimal: (animalData) => {
    const newAnimal = {
      id: nextId.animals++,
      ...animalData,
      intake_date: new Date().toISOString(),
      created_by: 2 // Mock user
    };
    mockAnimals.push(newAnimal);
    return newAnimal;
  },

  updateAnimal: (id, animalData) => {
    const index = mockAnimals.findIndex(animal => animal.id === parseInt(id));
    if (index !== -1) {
      mockAnimals[index] = { ...mockAnimals[index], ...animalData };
      return mockAnimals[index];
    }
    return null;
  },

  // Missions
  getMissions: (filters = {}) => {
    let filtered = [...mockMissions];
    if (filters.status) {
      filtered = filtered.filter(mission => mission.status === filters.status);
    }
    if (filters.priority) {
      filtered = filtered.filter(mission => mission.priority === filters.priority);
    }
    return filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  createMission: (missionData) => {
    const driver = mockUsers.find(u => u.id === missionData.assigned_driver);
    const newMission = {
      id: nextId.missions++,
      ...missionData,
      status: 'offen',
      driver_name: driver ? driver.username : null,
      creator_name: 'hotliner1',
      created_by: 4,
      created_at: new Date().toISOString()
    };
    mockMissions.push(newMission);
    return newMission;
  },

  updateMissionStatus: (id, statusData) => {
    const index = mockMissions.findIndex(mission => mission.id === parseInt(id));
    if (index !== -1) {
      mockMissions[index] = { 
        ...mockMissions[index], 
        status: statusData.status,
        notes: statusData.notes,
        completed_at: statusData.status === 'abgeschlossen' ? new Date().toISOString() : null
      };
      return mockMissions[index];
    }
    return null;
  },

  // Calls
  getCalls: (filters = {}) => {
    let filtered = [...mockCalls];
    if (filters.status) {
      filtered = filtered.filter(call => call.status === filters.status);
    }
    if (filters.priority) {
      filtered = filtered.filter(call => call.priority === filters.priority);
    }
    return filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  createCall: (callData) => {
    const newCall = {
      id: nextId.calls++,
      ...callData,
      status: 'offen',
      handled_by: 4,
      handler_name: 'hotliner1',
      created_at: new Date().toISOString()
    };
    mockCalls.push(newCall);
    return newCall;
  },

  updateCall: (id, callData) => {
    const index = mockCalls.findIndex(call => call.id === parseInt(id));
    if (index !== -1) {
      mockCalls[index] = { 
        ...mockCalls[index], 
        status: callData.status,
        notes: callData.notes,
        resolved_at: callData.status === 'abgeschlossen' ? new Date().toISOString() : null
      };
      return mockCalls[index];
    }
    return null;
  },

  // Users
  getDrivers: () => {
    return mockUsers.filter(user => user.role === 'fahrer').map(user => ({
      id: user.id,
      username: user.username
    }));
  }
};