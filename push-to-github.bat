@echo off
echo 🚀 Push zu GitHub
echo ==================

REM Git-Pfad hinzufügen
set PATH=%PATH%;C:\Program Files\Git\bin

echo 📋 Bitte gib deine GitHub-Repository-URL ein:
echo Beispiel: https://github.com/username/tierheim-management-system.git
set /p REPO_URL="Repository URL: "

if "%REPO_URL%"=="" (
    echo ❌ Keine URL eingegeben. Abbruch.
    pause
    exit /b 1
)

echo.
echo 🔗 Remote Repository hinzufügen...
git remote add origin %REPO_URL%

echo 🌿 Branch zu main umbenennen...
git branch -M main

echo 📤 Zu GitHub pushen...
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Erfolgreich zu GitHub gepusht!
    echo 🌐 Dein Repository ist jetzt verfügbar unter: %REPO_URL%
    echo.
    echo 🎯 Nächste Schritte:
    echo - Repository-Beschreibung hinzufügen
    echo - Topics hinzufügen: tierheim, animal-shelter, react, typescript
    echo - GitHub Pages aktivieren (optional)
    echo - Issues und Discussions aktivieren
) else (
    echo.
    echo ❌ Fehler beim Pushen. Mögliche Lösungen:
    echo - Prüfe deine GitHub-Anmeldedaten
    echo - Verwende Personal Access Token als Passwort
    echo - Prüfe die Repository-URL
)

echo.
pause