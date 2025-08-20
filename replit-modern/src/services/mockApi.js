// Erweiterte Mock-API mit modernen Features
const mockUsers = [
  { 
    id: 1, 
    username: 'admin', 
    password: 'password', 
    role: 'admin', 
    email: 'admin@tierheim.de',
    firstName: 'Max',
    lastName: 'Mustermann',
    avatar: '👨‍💼',
    phone: '+49 123 456789',
    department: 'Verwaltung',
    joinDate: '2020-01-15',
    permissions: ['all']
  },
  { 
    id: 2, 
    username: 'pfleger1', 
    password: 'password', 
    role: 'pfleger', 
    email: 'pfleger1@tierheim.de',
    firstName: 'Anna',
    lastName: 'Schmidt',
    avatar: '👩‍⚕️',
    phone: '+49 123 456790',
    department: 'Tierpflege',
    joinDate: '2021-03-10',
    permissions: ['animals', 'medical']
  },
  { 
    id: 3, 
    username: 'fahrer1', 
    password: 'password', 
    role: 'fahrer', 
    email: 'fahrer1@tierheim.de',
    firstName: 'Tom',
    lastName: 'Weber',
    avatar: '👨‍🚒',
    phone: '+49 123 456791',
    department: 'Rettungsdienst',
    joinDate: '2021-06-20',
    permissions: ['missions', 'transport']
  },
  { 
    id: 4, 
    username: 'hotliner1', 
    password: 'password', 
    role: 'hotliner', 
    email: 'hotliner1@tierheim.de',
    firstName: 'Lisa',
    lastName: 'Müller',
    avatar: '👩‍💻',
    phone: '+49 123 456792',
    department: 'Kommunikation',
    joinDate: '2022-01-05',
    permissions: ['calls', 'missions']
  },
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
    description: 'Sehr freundlich und verspielt. Verträgt sich gut mit anderen Hunden und Kindern.',
    medical_notes: 'Geimpft, gechipt, kastriert. Letzte Untersuchung: 15.02.2024',
    microchip: '276001234567890',
    intake_date: '2024-01-15T10:00:00Z',
    created_by: 2,
    weight: 25.5,
    color: 'Golden',
    temperament: ['freundlich', 'verspielt', 'gehorsam'],
    medical_history: [
      { date: '2024-02-15', type: 'Impfung', description: 'Jahresimpfung', vet: 'Dr. Schmidt' },
      { date: '2024-01-20', type: 'Untersuchung', description: 'Aufnahmeuntersuchung', vet: 'Dr. Weber' }
    ],
    photos: ['🐕'],
    adoption_fee: 250,
    special_needs: false,
    good_with_kids: true,
    good_with_dogs: true,
    good_with_cats: false,
    energy_level: 'hoch',
    training_level: 'grundausbildung'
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
    medical_notes: 'Geimpft, kastriert. Leichte Allergie gegen bestimmte Futtersorten.',
    microchip: '276001234567891',
    intake_date: '2024-02-01T14:30:00Z',
    created_by: 2,
    weight: 4.2,
    color: 'Schwarz-Weiß',
    temperament: ['ruhig', 'verschmust', 'schüchtern'],
    medical_history: [
      { date: '2024-02-10', type: 'Kastration', description: 'Kastration durchgeführt', vet: 'Dr. Schmidt' }
    ],
    photos: ['🐱'],
    adoption_fee: 150,
    special_needs: true,
    good_with_kids: true,
    good_with_dogs: false,
    good_with_cats: false,
    energy_level: 'niedrig',
    training_level: 'stubenrein'
  },
  {
    id: 3,
    name: 'Luna',
    species: 'Kaninchen',
    breed: 'Zwergkaninchen',
    age: 1,
    gender: 'weiblich',
    status: 'vermittelt',
    description: 'Sehr zutraulich und neugierig. Perfekt für Familien.',
    medical_notes: 'Gesund, geimpft gegen RHD und Myxomatose',
    microchip: null,
    intake_date: '2024-01-20T09:15:00Z',
    created_by: 2,
    weight: 1.8,
    color: 'Braun-Weiß',
    temperament: ['neugierig', 'zutraulich', 'aktiv'],
    medical_history: [
      { date: '2024-01-25', type: 'Impfung', description: 'RHD/Myxomatose Impfung', vet: 'Dr. Weber' }
    ],
    photos: ['🐰'],
    adoption_fee: 80,
    special_needs: false,
    good_with_kids: true,
    good_with_dogs: false,
    good_with_cats: false,
    energy_level: 'mittel',
    training_level: 'keine'
  }
];

let mockMissions = [
  {
    id: 1,
    title: 'Katzenrettung Hauptstraße',
    description: 'Katze sitzt seit 2 Tagen auf Baum fest, ca. 8m hoch. Feuerwehr bereits informiert.',
    location: 'Hauptstraße 123, 12345 Musterstadt',
    coordinates: { lat: 52.5200, lng: 13.4050 },
    priority: 'mittel',
    status: 'offen',
    assigned_driver: 3,
    driver_name: 'Tom Weber',
    created_by: 4,
    creator_name: 'Lisa Müller',
    created_at: '2024-02-15T08:30:00Z',
    estimated_duration: 120,
    equipment_needed: ['Leiter', 'Transportbox', 'Handschuhe'],
    notes: 'Besitzer vor Ort, sehr besorgt',
    urgency_level: 3,
    weather_conditions: 'sonnig, 15°C',
    contact_person: 'Frau Meyer',
    contact_phone: '+49 123 987654'
  },
  {
    id: 2,
    title: 'Verletzte Taube Stadtpark',
    description: 'Taube mit gebrochenem Flügel gefunden, kann nicht fliegen',
    location: 'Stadtpark, Nähe Spielplatz',
    coordinates: { lat: 52.5170, lng: 13.4000 },
    priority: 'hoch',
    status: 'unterwegs',
    assigned_driver: 3,
    driver_name: 'Tom Weber',
    created_by: 4,
    creator_name: 'Lisa Müller',
    created_at: '2024-02-15T10:15:00Z',
    estimated_duration: 60,
    equipment_needed: ['Transportbox', 'Handschuhe', 'Erste-Hilfe-Set'],
    notes: 'Transportbox mitgenommen, Tierarzt bereits informiert',
    urgency_level: 4,
    weather_conditions: 'bewölkt, 12°C',
    contact_person: 'Herr Schmidt',
    contact_phone: '+49 123 876543'
  }
];

let mockCalls = [
  {
    id: 1,
    caller_name: 'Maria Schmidt',
    caller_phone: '0123-456789',
    caller_email: 'maria.schmidt@email.de',
    subject: 'Fundtier - Hund entlaufen',
    description: 'Habe einen herrenlosen Hund gefunden, läuft seit Stunden in der Nachbarschaft herum. Sehr freundlich, aber ohne Halsband.',
    priority: 'mittel',
    status: 'offen',
    handled_by: 4,
    handler_name: 'Lisa Müller',
    created_at: '2024-02-15T09:00:00Z',
    notes: null,
    call_duration: 180,
    follow_up_required: true,
    follow_up_date: '2024-02-16T09:00:00Z',
    location: 'Gartenstraße 45, 12345 Musterstadt',
    animal_description: 'Mittelgroßer Hund, braun-weiß, sehr freundlich',
    urgency_score: 6
  },
  {
    id: 2,
    caller_name: 'Thomas Müller',
    caller_phone: '0987-654321',
    caller_email: 'thomas.mueller@email.de',
    subject: 'Wildtier in Not',
    description: 'Igel mit Verletzung im Garten gefunden. Bewegt sich kaum, scheint Schmerzen zu haben.',
    priority: 'hoch',
    status: 'bearbeitung',
    handled_by: 4,
    handler_name: 'Lisa Müller',
    created_at: '2024-02-15T11:30:00Z',
    notes: 'Einsatz wurde erstellt, Fahrer unterwegs',
    call_duration: 240,
    follow_up_required: true,
    follow_up_date: '2024-02-15T16:00:00Z',
    location: 'Rosenweg 12, 12345 Musterstadt',
    animal_description: 'Igel, ca. 15cm, Verletzung am rechten Hinterbein',
    urgency_score: 8
  }
];

// Analytics Data
const mockAnalytics = {
  totalAnimals: 156,
  totalMissions: 89,
  totalCalls: 234,
  monthlyStats: [
    { month: 'Jan', animals: 12, missions: 8, calls: 23 },
    { month: 'Feb', animals: 15, missions: 12, calls: 28 },
    { month: 'Mar', animals: 18, missions: 15, calls: 32 },
    { month: 'Apr', animals: 14, missions: 10, calls: 25 },
    { month: 'Mai', animals: 20, missions: 18, calls: 35 },
    { month: 'Jun', animals: 16, missions: 14, calls: 30 }
  ],
  speciesDistribution: [
    { name: 'Hunde', value: 45, color: '#8884d8' },
    { name: 'Katzen', value: 38, color: '#82ca9d' },
    { name: 'Kaninchen', value: 12, color: '#ffc658' },
    { name: 'Vögel', value: 8, color: '#ff7300' },
    { name: 'Sonstige', value: 5, color: '#00ff88' }
  ],
  missionTypes: [
    { type: 'Tierrettung', count: 45 },
    { type: 'Transport', count: 23 },
    { type: 'Notfall', count: 12 },
    { type: 'Kontrolle', count: 9 }
  ]
};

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
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(animal => 
        animal.name.toLowerCase().includes(search) ||
        animal.breed.toLowerCase().includes(search) ||
        animal.description.toLowerCase().includes(search)
      );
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
      created_by: 2,
      medical_history: [],
      photos: ['🐾'],
      temperament: animalData.temperament || [],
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
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(mission => 
        mission.title.toLowerCase().includes(search) ||
        mission.location.toLowerCase().includes(search) ||
        mission.description.toLowerCase().includes(search)
      );
    }
    return filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  getMission: (id) => {
    return mockMissions.find(mission => mission.id === parseInt(id));
  },

  createMission: (missionData) => {
    const driver = mockUsers.find(u => u.id === missionData.assigned_driver);
    const newMission = {
      id: nextId.missions++,
      ...missionData,
      status: 'offen',
      driver_name: driver ? `${driver.firstName} ${driver.lastName}` : null,
      creator_name: 'Lisa Müller',
      created_by: 4,
      created_at: new Date().toISOString(),
      urgency_level: missionData.urgency_level || 3,
      equipment_needed: missionData.equipment_needed || [],
      coordinates: missionData.coordinates || { lat: 52.5200, lng: 13.4050 }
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
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(call => 
        call.subject.toLowerCase().includes(search) ||
        call.caller_name.toLowerCase().includes(search) ||
        call.description.toLowerCase().includes(search)
      );
    }
    return filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  getCall: (id) => {
    return mockCalls.find(call => call.id === parseInt(id));
  },

  createCall: (callData) => {
    const newCall = {
      id: nextId.calls++,
      ...callData,
      status: 'offen',
      handled_by: 4,
      handler_name: 'Lisa Müller',
      created_at: new Date().toISOString(),
      call_duration: Math.floor(Math.random() * 300) + 60,
      urgency_score: callData.urgency_score || Math.floor(Math.random() * 10) + 1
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
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: `${user.firstName} ${user.lastName}`
    }));
  },

  getUsers: () => {
    return mockUsers.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  },

  // Analytics
  getAnalytics: () => {
    return mockAnalytics;
  },

  // Dashboard Stats
  getDashboardStats: () => {
    const today = new Date();
    const thisMonth = today.getMonth();
    
    return {
      totalAnimals: mockAnimals.length,
      activeMissions: mockMissions.filter(m => ['offen', 'unterwegs', 'vor_ort'].includes(m.status)).length,
      openCalls: mockCalls.filter(c => ['offen', 'bearbeitung'].includes(c.status)).length,
      emergencies: [
        ...mockMissions.filter(m => m.priority === 'notfall' && ['offen', 'unterwegs'].includes(m.status)),
        ...mockCalls.filter(c => c.priority === 'notfall' && ['offen', 'bearbeitung'].includes(c.status))
      ].length,
      monthlyIntake: mockAnimals.filter(a => new Date(a.intake_date).getMonth() === thisMonth).length,
      adoptionRate: Math.round((mockAnimals.filter(a => a.status === 'vermittelt').length / mockAnimals.length) * 100),
      averageStayDuration: 28, // Tage
      criticalMedicalCases: mockAnimals.filter(a => a.special_needs).length
    };
  }
};