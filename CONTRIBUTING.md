# 🤝 Beitragen zum Tierheim Management System

Vielen Dank für dein Interesse, zum Tierheim Management System beizutragen! Jeder Beitrag hilft dabei, die Arbeit von Tierheimen und Tierschutzvereinen zu verbessern.

## 🚀 Wie kann ich beitragen?

### 🐛 Bug Reports
- Verwende die [Issue-Templates](https://github.com/[username]/tierheim-management-system/issues/new/choose)
- Beschreibe das Problem detailliert
- Füge Screenshots hinzu, wenn möglich
- Gib deine Browser-/System-Informationen an

### 💡 Feature Requests
- Erkläre, warum das Feature nützlich wäre
- Beschreibe die gewünschte Funktionalität
- Berücksichtige verschiedene Benutzerrollen (Pfleger, Fahrer, Hotliner)

### 🔧 Code Contributions

#### Setup für Entwicklung
```bash
# Repository forken und klonen
git clone https://github.com/[dein-username]/tierheim-management-system.git
cd tierheim-management-system

# Abhängigkeiten installieren
npm run install-all

# Demo-Daten erstellen
npm run setup

# Entwicklungsserver starten
npm run dev
```

#### Branch-Strategie
- `main` - Produktionsversion
- `develop` - Entwicklungsversion
- `feature/feature-name` - Neue Features
- `bugfix/bug-description` - Bugfixes
- `hotfix/critical-fix` - Kritische Fixes

#### Commit-Nachrichten
Verwende das [Conventional Commits](https://www.conventionalcommits.org/) Format:

```
feat: add animal photo upload functionality
fix: resolve mobile navigation issue
docs: update installation instructions
style: improve responsive design for tablets
refactor: optimize database queries
test: add unit tests for animal service
```

#### Pull Request Prozess
1. **Fork** das Repository
2. **Branch** erstellen: `git checkout -b feature/amazing-feature`
3. **Änderungen** committen: `git commit -m 'feat: add amazing feature'`
4. **Push** zum Branch: `git push origin feature/amazing-feature`
5. **Pull Request** öffnen

### 📝 Dokumentation
- README.md verbessern
- Code-Kommentare hinzufügen
- API-Dokumentation erweitern
- Benutzerhandbuch erstellen

## 🎯 Entwicklungsrichtlinien

### Code-Stil
- **TypeScript** für neue Frontend-Komponenten
- **ESLint** und **Prettier** für Code-Formatierung
- **Material-UI** Komponenten verwenden
- **Responsive Design** beachten

### Testing
```bash
# Frontend Tests
cd client && npm test

# Backend Tests
npm test

# E2E Tests
npm run test:e2e
```

### Accessibility
- WCAG 2.1 AA Standards befolgen
- Keyboard-Navigation unterstützen
- Screen-Reader kompatibel
- Ausreichende Farbkontraste

## 🏷️ Labels und Prioritäten

### Labels
- `bug` - Fehler im Code
- `enhancement` - Neue Features
- `documentation` - Dokumentation
- `good first issue` - Gut für Einsteiger
- `help wanted` - Hilfe benötigt
- `priority: high` - Hohe Priorität
- `priority: low` - Niedrige Priorität

### Prioritäten
1. **Kritisch** - Sicherheitslücken, Datenverlust
2. **Hoch** - Funktionalität beeinträchtigt
3. **Mittel** - Verbesserungen, neue Features
4. **Niedrig** - Kosmetische Änderungen

## 🌍 Internationalisierung

Das System soll mehrsprachig werden:
- Deutsch (Standard)
- Englisch
- Weitere Sprachen willkommen

## 🔒 Sicherheit

### Sicherheitslücken melden
- **NICHT** öffentlich als Issue melden
- E-Mail an: security@tierheim-app.de
- Verwende PGP-Verschlüsselung wenn möglich

### Sicherheits-Guidelines
- Keine Passwörter im Code
- Input-Validierung auf Client und Server
- SQL-Injection Schutz
- XSS-Schutz implementieren

## 📋 Checkliste für Pull Requests

- [ ] Code folgt den Stil-Richtlinien
- [ ] Selbst-Review durchgeführt
- [ ] Tests hinzugefügt/aktualisiert
- [ ] Dokumentation aktualisiert
- [ ] Mobile Responsiveness getestet
- [ ] Accessibility geprüft
- [ ] Browser-Kompatibilität getestet

## 🎉 Anerkennung

Alle Beitragenden werden in der [CONTRIBUTORS.md](CONTRIBUTORS.md) aufgeführt.

## ❓ Fragen?

- **Discord**: [Tierheim Dev Community](https://discord.gg/tierheim-dev)
- **E-Mail**: dev@tierheim-app.de
- **Issues**: Für technische Fragen

---

**Vielen Dank für deine Unterstützung!** 🐾

*Gemeinsam machen wir die Welt für Tiere besser.*