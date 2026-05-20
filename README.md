
# Work in Progress!
# Wichtel-Tool 

Ein einfaches Tool zur Organisation von Wichtel-Aktionen. Erstelle Räume, füge Teilnehmer hinzu und lose die Wichtelpartner aus.

## Features

- Erstellen von Wichtel-Räumen
- Hinzufügen von Teilnehmern
- Automatisches Auslosen der Partner
- SQLite-Datenbank zur Speicherung der Daten

## Installation

1. Klone das Repository:
   ```bash
   git clone <repository-url>
   cd wichtel-tool
   ```

2. Installiere die Abhängigkeiten:
   ```bash
   npm install
   ```

3. Initialisiere die Datenbank:
   ```bash
   npm run migrate
   ```

## Starten des Servers

### Entwicklung
Um den Server im Entwicklungsmodus mit automatischem Neustart (nodemon) zu starten:
```bash
npm run devStart
```

### Produktion
```bash
node server/server.js
```

Der Server ist standardmäßig unter `http://localhost:3000` erreichbar.

## Technologien

- **Backend:** Node.js, Express
- **Datenbank:** SQLite (via better-sqlite3 und Knex)
- **Frontend:** HTML, CSS, JavaScript (Vanilla)
