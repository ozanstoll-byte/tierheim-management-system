@echo off
echo 🏥 Tierheim Management System - Git Setup
echo ==========================================

REM Git-Pfad hinzufügen
set PATH=%PATH%;C:\Program Files\Git\bin

echo ✅ Git-Pfad hinzugefügt

REM Git-Version prüfen
echo 📋 Git-Version:
git --version

echo.
echo 🔧 Git-Konfiguration (bitte anpassen):
echo git config --global user.name "Dein Name"
echo git config --global user.email "deine-email@example.com"
echo.

REM Repository initialisieren
echo 🚀 Repository initialisieren...
git init

echo ➕ Dateien hinzufügen...
git add .

echo 💾 Ersten Commit erstellen...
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

echo.
echo ✅ Git-Repository erfolgreich initialisiert!
echo.
echo 📋 Nächste Schritte:
echo 1. Erstelle ein Repository auf GitHub.com
echo 2. Führe aus: git remote add origin https://github.com/[username]/tierheim-management-system.git
echo 3. Führe aus: git branch -M main
echo 4. Führe aus: git push -u origin main
echo.
echo 📖 Detaillierte Anleitung: siehe GITHUB_SETUP.md
echo.
pause