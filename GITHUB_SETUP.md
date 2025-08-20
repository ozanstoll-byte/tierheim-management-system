# 🚀 GitHub Setup Anleitung

## 📋 Schritt-für-Schritt Anleitung

### 1. Git konfigurieren (einmalig)
```bash
# Git-Benutzer konfigurieren
git config --global user.name "Dein Name"
git config --global user.email "deine-email@example.com"
```

### 2. Repository auf GitHub erstellen
1. Gehe zu [github.com](https://github.com)
2. Klicke auf "New repository"
3. Repository-Name: `tierheim-management-system`
4. Beschreibung: `🏥 Moderne Web-Applikation für Tierheime und Tierschutzvereine`
5. Wähle "Public" (oder "Private" wenn gewünscht)
6. **NICHT** "Initialize with README" ankreuzen (wir haben bereits eine README)
7. Klicke "Create repository"

### 3. Lokales Repository initialisieren und pushen
```bash
# Repository initialisieren
git init

# Alle Dateien hinzufügen
git add .

# Ersten Commit erstellen
git commit -m "🎉 Initial commit: Tierheim Management System

✨ Features:
- 🐕 Tierverwaltung mit vollständiger Dokumentation
- 🚗 Einsatzmanagement für Tierrettungen
- 📞 Hotline-System für Anrufannahme
- 📊 Rollenbasiertes Dashboard
- 📱 Mobile-First Design mit Material-UI
- 🌐 Online-Editor Versionen (CodeSandbox, Replit, Glitch)

👥 Demo-Benutzer:
- Pfleger: pfleger1/password
- Fahrer: fahrer1/password  
- Hotliner: hotliner1/password
- Admin: admin/password

🛠️ Tech Stack: React 18, TypeScript, Material-UI, Node.js, SQLite"

# Remote Repository hinzufügen (ersetze [username] mit deinem GitHub-Benutzernamen)
git remote add origin https://github.com/[username]/tierheim-management-system.git

# Branch umbenennen zu main (falls nötig)
git branch -M main

# Zu GitHub pushen
git push -u origin main
```

### 4. Repository-Einstellungen optimieren

#### GitHub Pages aktivieren (optional)
1. Gehe zu Repository → Settings → Pages
2. Source: "Deploy from a branch"
3. Branch: `main` / `docs` (falls vorhanden)
4. Deine App ist dann verfügbar unter: `https://[username].github.io/tierheim-management-system`

#### Repository-Beschreibung hinzufügen
1. Gehe zu deinem Repository
2. Klicke auf das Zahnrad-Symbol neben "About"
3. Füge hinzu:
   - **Description**: `🏥 Moderne Web-Applikation für Tierheime zur Verwaltung von Einsätzen, Tierrettungen und Vorgängen`
   - **Website**: Link zur Live-Demo (falls vorhanden)
   - **Topics**: `tierheim`, `animal-shelter`, `react`, `typescript`, `material-ui`, `mobile-first`, `pwa`

#### Issues und Discussions aktivieren
1. Repository → Settings → General
2. Features → Issues ✅
3. Features → Discussions ✅ (optional)

### 5. Weitere Git-Befehle für die Entwicklung

```bash
# Status prüfen
git status

# Änderungen hinzufügen
git add .

# Commit erstellen
git commit -m "feat: add new feature"

# Zu GitHub pushen
git push

# Neuen Branch erstellen
git checkout -b feature/new-feature

# Branch wechseln
git checkout main

# Branches anzeigen
git branch -a

# Remote Repository aktualisieren
git pull
```

### 6. Commit-Nachrichten Konvention

Verwende [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Neue Features
git commit -m "feat: add animal photo upload"

# Bugfixes
git commit -m "fix: resolve mobile navigation issue"

# Dokumentation
git commit -m "docs: update installation guide"

# Styling
git commit -m "style: improve responsive design"

# Refactoring
git commit -m "refactor: optimize database queries"

# Tests
git commit -m "test: add unit tests for animal service"
```

### 7. Repository-Struktur

```
tierheim-management-system/
├── 📁 client/                 # React Frontend (TypeScript)
├── 📁 server/                 # Node.js Backend
├── 📁 codesandbox/           # CodeSandbox Version
├── 📁 replit/                # Replit Version  
├── 📁 glitch/                # Glitch Version
├── 📄 README.md              # Hauptdokumentation
├── 📄 CONTRIBUTING.md        # Beitrag-Richtlinien
├── 📄 LICENSE                # MIT Lizenz
├── 📄 .gitignore            # Git Ignore Regeln
└── 📄 package.json          # Projekt-Konfiguration
```

### 8. Live-Demo Links hinzufügen

Nach dem Push kannst du diese Links in der README.md hinzufügen:

```markdown
## 🌐 Live Demo

- **GitHub Repository**: https://github.com/[username]/tierheim-management-system
- **CodeSandbox**: [Direkt ausführen](https://codesandbox.io/s/github/[username]/tierheim-management-system/tree/main/codesandbox)
- **Replit**: [Fork und ausführen](https://replit.com/@[username]/tierheim-management-system)
```

### 9. Troubleshooting

**Problem**: Git nicht gefunden
```bash
# PATH aktualisieren (Windows)
$env:PATH += ";C:\Program Files\Git\bin"

# Oder PowerShell neu starten
```

**Problem**: Authentication failed
```bash
# GitHub Personal Access Token verwenden
# Settings → Developer settings → Personal access tokens → Generate new token
# Verwende Token als Passwort beim Push
```

**Problem**: Remote bereits existiert
```bash
# Remote entfernen und neu hinzufügen
git remote remove origin
git remote add origin https://github.com/[username]/tierheim-management-system.git
```

---

## 🎉 Fertig!

Dein Tierheim Management System ist jetzt auf GitHub verfügbar! 

**Nächste Schritte:**
1. ⭐ Repository mit einem Stern markieren
2. 📢 Mit der Community teilen
3. 🤝 Contributors einladen
4. 🚀 Issues und Feature Requests sammeln

**Happy Coding!** 🐾