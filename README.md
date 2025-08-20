# 🏥 Tierheim Management System

Eine moderne Web-Applikation für Tierheime und Tierschutzvereine zur Dokumentation und Verwaltung von Einsätzen, Tierrettungen und Vorgängen.

![Tierheim Management System](https://img.shields.io/badge/React-18.2.0-blue) ![Material-UI](https://img.shields.io/badge/Material--UI-5.11.0-blue) ![Node.js](https://img.shields.io/badge/Node.js-16+-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Live Demo

### Online-Editoren (Sofort ausführbar)
- **[CodeSandbox](https://codesandbox.io)** - Kopiere Dateien aus `codesandbox/`
- **[Replit](https://replit.com)** - Kopiere Dateien aus `replit/`
- **[Glitch](https://glitch.com)** - Kopiere Dateien aus `glitch/`
- **[StackBlitz](https://stackblitz.com)** - Verwende `codesandbox/` Dateien

## 👥 Benutzerrollen

| Rolle | Benutzername | Passwort | Berechtigung |
|-------|--------------|----------|--------------|
| 🐕 **Tierheimpfleger** | `pfleger1` | `password` | Tierverwaltung, Dokumentation, Vermittlung |
| 🚗 **Einsatzfahrer** | `fahrer1` | `password` | Einsätze, Tierrettung, Transporte |
| 📞 **Hotliner** | `hotliner1` | `password` | Anrufannahme, Meldungen, Koordination |
| 👑 **Admin** | `admin` | `password` | Vollzugriff auf alle Bereiche |

## ✨ Features

### 🐾 Tierverwaltung
- Tiere aufnehmen und registrieren
- Medizinische Notizen und Behandlungshistorie
- Status-Tracking (aufgenommen, vermittelt, behandlung, verstorben)
- Mikrochip-Verwaltung
- Foto-Upload und Dokumentation

### 🚑 Einsatzmanagement
- Tierrettungen koordinieren und dokumentieren
- Einsätze erstellen und Fahrern zuweisen
- Prioritäten setzen (niedrig, mittel, hoch, Notfall)
- Status-Updates in Echtzeit (offen, unterwegs, vor Ort, abgeschlossen)
- GPS-Koordinaten und Standortverfolgung

### 📞 Hotline-System
- Anrufe entgegennehmen und dokumentieren
- Meldungen kategorisieren und priorisieren
- Rückrufnummern und Kontaktdaten verwalten
- Automatische Einsatzerstellung aus Anrufen

### 📊 Dashboard & Statistiken
- Rollenbasierte Übersichten
- Echtzeit-Statistiken (Tiere, aktive Einsätze, offene Anrufe)
- Notfall-Übersicht mit Alarmen
- Schnellzugriff auf wichtige Funktionen

## 🎨 Design & UX

- **📱 Mobile-First**: Optimiert für Smartphones und Tablets
- **🎯 Touch-freundlich**: Große Buttons und einfache Navigation
- **🌈 Material Design**: Moderne, intuitive Benutzeroberfläche
- **🔐 Rollenbasiert**: Verschiedene Ansichten je nach Benutzerrolle
- **⚡ Responsive**: Funktioniert auf allen Bildschirmgrößen
- **🌙 PWA-ready**: Offline-Funktionalität möglich

## 🛠️ Technologie-Stack

### Frontend
- **React 18** mit TypeScript
- **Material-UI (MUI)** für Design-System
- **React Router** für Navigation
- **Axios** für API-Kommunikation
- **Emotion** für CSS-in-JS

### Backend
- **Node.js** mit Express
- **SQLite** (Entwicklung) / **PostgreSQL** (Produktion)
- **JWT** für Authentifizierung
- **bcryptjs** für Passwort-Hashing
- **Multer** für Datei-Uploads

## 🚀 Installation & Setup

### Voraussetzungen
- Node.js (Version 16 oder höher)
- npm oder yarn

### Lokale Installation
```bash
# Repository klonen
git clone https://github.com/[username]/tierheim-management-system.git
cd tierheim-management-system

# Abhängigkeiten installieren
npm run install-all

# Demo-Daten erstellen
npm run setup

# Entwicklungsserver starten
npm run dev
```

Die Anwendung ist dann verfügbar unter:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### Online-Editoren
Für eine schnelle Demo ohne lokale Installation:

1. **CodeSandbox**: Kopiere Dateien aus `codesandbox/` Ordner
2. **Replit**: Verwende Dateien aus `replit/` Ordner
3. **Glitch**: Nutze `glitch/` Konfiguration

## 📋 Verwendung

### Beispiel-Workflows

**🔥 Als Hotliner:**
1. Anruf entgegennehmen → "Anruf dokumentieren"
2. Priorität bewerten und Details erfassen
3. Bei Bedarf Einsatz erstellen → "Neuer Einsatz"
4. Fahrer zuweisen und benachrichtigen

**🚗 Als Einsatzfahrer:**
1. Zugewiesene Einsätze einsehen → "Einsätze"
2. Einsatz starten → Status "Unterwegs"
3. Vor Ort ankommen → Status "Vor Ort"
4. Tier retten und transportieren
5. Einsatz abschließen → Status "Abgeschlossen"

**🐕 Als Tierheimpfleger:**
1. Gerettetes Tier aufnehmen → "Neues Tier"
2. Vollständige Dokumentation erstellen
3. Medizinische Untersuchung dokumentieren
4. Vermittlungsprozess verwalten
5. Status aktualisieren bei Vermittlung

## 🔧 Konfiguration

### Umgebungsvariablen (.env)
```env
NODE_ENV=development
PORT=5000
JWT_SECRET=your_secure_secret_key
DATABASE_URL=sqlite:./server/tierheim.db
```

### Produktionsumgebung
```bash
# Build erstellen
npm run build

# Produktionsserver starten
NODE_ENV=production npm start
```

## 🤝 Beitragen

Beiträge sind willkommen! Bitte beachte:

1. Fork das Repository
2. Erstelle einen Feature-Branch (`git checkout -b feature/AmazingFeature`)
3. Committe deine Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Push zum Branch (`git push origin feature/AmazingFeature`)
5. Öffne eine Pull Request

## 📝 Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Siehe [LICENSE](LICENSE) für Details.

## 🙏 Danksagungen

- **Material-UI Team** für das großartige Design-System
- **React Team** für das fantastische Framework
- **Alle Tierheime und Tierschutzvereine** für ihre wichtige Arbeit

## 📞 Support

Bei Fragen oder Problemen:
- Öffne ein [Issue](https://github.com/[username]/tierheim-management-system/issues)
- Kontaktiere uns per E-Mail: support@tierheim-app.de

---

**Entwickelt mit ❤️ für den Tierschutz** 🐾

*Dieses Projekt wurde speziell für Tierheime und Tierschutzvereine entwickelt, um ihre wichtige Arbeit zu unterstützen und zu digitalisieren.*