# Installation und Setup

## Voraussetzungen
- Node.js (Version 16 oder höher)
- npm oder yarn

## Installation

1. **Abhängigkeiten installieren:**
```bash
npm run install-all
```

2. **Demo-Daten erstellen:**
```bash
npm run setup
```

3. **Anwendung starten:**
```bash
npm run dev
```

Die Anwendung ist dann verfügbar unter:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Demo-Zugänge

Nach dem Setup stehen folgende Demo-Benutzer zur Verfügung:

| Rolle | Benutzername | Passwort | Berechtigung |
|-------|--------------|----------|--------------|
| Admin | admin | password | Vollzugriff |
| Pfleger | pfleger1 | password | Tiere verwalten |
| Fahrer | fahrer1 | password | Einsätze bearbeiten |
| Hotliner | hotliner1 | password | Anrufe & Einsätze |

## Funktionen nach Rolle

### Tierheimpfleger
- Tiere aufnehmen und verwalten
- Tierdaten bearbeiten
- Medizinische Notizen pflegen
- Dashboard mit Tierstatistiken

### Einsatzfahrer
- Einsätze einsehen und bearbeiten
- Einsatzstatus aktualisieren (unterwegs, vor Ort, abgeschlossen)
- Mobile-optimierte Bedienung für unterwegs

### Hotliner
- Anrufe dokumentieren
- Einsätze erstellen und zuweisen
- Prioritäten setzen
- Notfälle kennzeichnen

## Mobile Nutzung

Die Anwendung ist vollständig responsive und für mobile Geräte optimiert:
- Touch-freundliche Bedienung
- Offline-Funktionalität (PWA)
- Schnelle Navigation
- Große Buttons für mobile Nutzung

## Produktionsumgebung

Für die Produktion:

1. Umgebungsvariablen anpassen (.env):
```
NODE_ENV=production
JWT_SECRET=your_secure_secret_key
DATABASE_URL=your_database_url
```

2. Build erstellen:
```bash
npm run build
```

3. Server starten:
```bash
npm start
```