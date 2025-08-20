# 🏥 Tierheim Management System - Online Demo

Eine vollständige Web-Applikation für Tierheime und Tierschutzvereine zur Verwaltung von Einsätzen, Tierrettungen und Vorgängen.

## 🚀 Live Demo

Diese App kann direkt in Online-Editoren wie **CodeSandbox** oder **StackBlitz** ausgeführt werden:

### CodeSandbox
1. Gehe zu [codesandbox.io](https://codesandbox.io)
2. Klicke auf "Create Sandbox"
3. Wähle "Import from GitHub" oder lade die Dateien hoch
4. Die App startet automatisch

### StackBlitz
1. Gehe zu [stackblitz.com](https://stackblitz.com)
2. Klicke auf "Create React App"
3. Ersetze die Dateien mit diesem Code
4. Die App läuft sofort

## 👥 Demo-Benutzer

| Rolle | Benutzername | Passwort | Berechtigung |
|-------|--------------|----------|--------------|
| **Admin** | admin | password | Vollzugriff auf alle Bereiche |
| **Pfleger** | pfleger1 | password | Tierverwaltung und -pflege |
| **Fahrer** | fahrer1 | password | Einsätze und Tierrettung |
| **Hotliner** | hotliner1 | password | Anrufe und Einsatzkoordination |

## 📱 Features

### 🐕 Tierverwaltung
- Tiere aufnehmen und registrieren
- Medizinische Notizen und Behandlungen
- Status-Tracking (aufgenommen, vermittelt, etc.)
- Mikrochip-Verwaltung

### 🚗 Einsatzmanagement
- Tierrettungen koordinieren
- Einsätze zuweisen und verfolgen
- Prioritäten setzen (niedrig bis Notfall)
- Status-Updates in Echtzeit

### 📞 Hotline-System
- Anrufe dokumentieren
- Meldungen kategorisieren
- Rückrufnummern verwalten
- Prioritäten bewerten

### 📊 Dashboard
- Rollenbasierte Statistiken
- Schnellzugriff auf wichtige Funktionen
- Notfall-Übersicht
- Aktivitäts-Tracking

## 🎨 Design Features

- **Mobile-First**: Optimiert für Smartphones und Tablets
- **Responsive**: Funktioniert auf allen Bildschirmgrößen
- **Material Design**: Moderne, intuitive Benutzeroberfläche
- **Rollenbasiert**: Verschiedene Ansichten je nach Benutzerrolle
- **Touch-freundlich**: Große Buttons und einfache Navigation

## 🛠️ Technologie

- **React 18** mit Hooks
- **Material-UI (MUI)** für das Design
- **React Router** für Navigation
- **Mock-API** für Demo-Daten
- **Responsive Design** mit CSS-in-JS

## 📋 Verwendung

1. **Anmelden**: Verwende einen der Demo-Benutzer
2. **Dashboard**: Überblick über aktuelle Statistiken
3. **Navigation**: Menü links oder Hamburger-Menü auf Mobile
4. **Funktionen**: Je nach Rolle verschiedene Bereiche verfügbar

### Beispiel-Workflows:

**Als Hotliner:**
1. Anruf entgegennehmen → "Anruf dokumentieren"
2. Einsatz erstellen → "Neuer Einsatz"
3. Fahrer zuweisen und Priorität setzen

**Als Fahrer:**
1. Einsätze einsehen → "Einsätze"
2. Status aktualisieren → "Einsatz starten"
3. Vor Ort → "Vor Ort angekommen"
4. Abschließen → "Einsatz abschließen"

**Als Pfleger:**
1. Tier aufnehmen → "Neues Tier"
2. Daten erfassen und Fotos hinzufügen
3. Medizinische Notizen pflegen
4. Vermittlungsstatus aktualisieren

## 🔧 Anpassungen

Die App verwendet Mock-Daten in `src/services/mockApi.js`. Für eine Produktionsversion würde diese durch echte API-Calls ersetzt werden.

## 📱 Mobile Optimierung

- Touch-freundliche Bedienung
- Floating Action Buttons (FAB) für schnelle Aktionen
- Responsive Navigation mit Drawer
- Optimierte Formulare für mobile Eingabe

---

**Entwickelt für Tierheime und Tierschutzvereine** 🐾