# 📚 Schüler-Rücklauf App

Eine moderne, mobile-optimierte Web-Anwendung zur Verwaltung von Schüler-Checklisten. Ideal für Lehrkräfte, um den Rücklauf verschiedener Aufgaben und Dokumente pro Schüler zu verfolgen.

## 🎯 Features

### 3 Bereiche:

#### 📋 **Übersicht** 
- Wähle eine Checkliste aus
- Schüler per Tap/Klick abhaken
- Filter: Alle / Offen / Erledigt
- Schüler suchen
- Fortschrittsbalken
- "Alle abhaken" und "Zurücksetzen" Buttons

#### 📝 **Listen**
- Erstelle beliebig viele Checklisten (z.B. Buchgeld, Ausflug, Elternabend, Einverständniserklärung)
- Bearbeite oder lösche bestehende Listen
- Sehe den Fortschritt jeder Liste
- Füge optionale Beschreibungen hinzu

#### 👥 **Schüler**
- Verwalte die Schülerliste
- Füge neue Schüler hinzu
- Bearbeite oder lösche Schüler
- Durchsuche die Schülerliste
- Schüleranzahl anzeigen

## ✨ Funktionen

- ✅ Schüler einzeln abhaken (per Tipp/Klick)
- ✅ "Alle abhaken" / "Alle zurücksetzen" mit einem Klick
- ✅ Fortschrittsbalken pro Checkliste (in %)
- ✅ Filter: Alle / Offen / Erledigt
- ✅ Schüler suchen (live)
- ✅ Daten werden automatisch gespeichert (LocalStorage)
- ✅ Demo-Daten beim ersten Start (Klasse 3a mit 10 Schülern + 3 Beispiel-Listen)
- ✅ Optimiert für iPhone, iPad & Desktop
- ✅ Responsive Design (Mobile-First Approach)
- ✅ Keine Internetverbindung erforderlich (lokal speichernde Daten)

## 🚀 Technologie

- **React 18** - UI Framework
- **Vite** - Schneller Build-Tool und Dev-Server
- **CSS3** - Modernes, responsives Styling
- **LocalStorage** - Lokale Datenspeicherung ohne Backend

## 📱 Installation & Start

### Voraussetzungen
- Node.js (v16 oder höher)
- npm oder yarn

### Installation

```bash
cd /workspaces/Schueler-Ruecklauf
npm install
```

### Entwicklung

```bash
npm run dev
```

Die App wird automatisch auf `http://localhost:5173/` geöffnet.

### Produktion

```bash
npm run build
```

Die optimierte App wird in den `dist/` Ordner kompiliert.

## 📊 Datenspeicherung

Die App speichert alle Daten lokal im Browser mit **LocalStorage**:
- Schülerlisten
- Checklisten
- Abhaken-Status pro Schüler

**Wichtig**: Daten werden per Browser/Gerät gespeichert. Wenn der Browser-Cache gelöscht wird, gehen die Daten verloren.

## 🎨 Design-Highlights

- **Modernes UI** mit Indigo-Farbschema
- **Responsive Layout** für alle Gerätegrößen
- **Touch-optimiert** für Handy & Tablet
- **Schnelle Performance** mit Vite
- **Intuitives Interface** für schnelle Bedienung

## 📐 Responsive Breakpoints

- **Desktop**: Vollständiges Layout mit drei Spalten
- **Tablet** (≤768px): Angepasstes Layout, einspaltig
- **Handy** (≤480px): Minimal optimiert, Touch-freundlich

## 🔄 State Management

Die App verwendet React Hooks für State Management:
- `useData()` Hook verwaltet alle Daten (Schüler, Listen, Abhaken)
- Automatische Synchronisation mit LocalStorage
- Einfache Erweiterbar für zukünftige Features

## 📦 Projektstruktur

```
src/
├── App.jsx              # Hauptkomponente mit Navigation
├── App.css              # Globales Styling
├── index.css            # Reset & Base-Styles
├── main.jsx             # React Entry Point
├── hooks/
│   └── useData.js       # State Management Hook
└── components/
    ├── OverviewTab.jsx  # Übersicht-Bereich
    ├── ChecklistsTab.jsx # Listen-Verwaltung
    ├── StudentsTab.jsx   # Schüler-Verwaltung
    └── ProgressBar.jsx   # Progress-Komponente
```

## 🚀 Deploying

Die App kann einfach auf statischen Hosting-Servern gehostet werden:

1. **Vercel**: `vercel` Kommando
2. **Netlify**: Drag & Drop den `dist/` Ordner
3. **GitHub Pages**: Push zu `gh-pages` Branch
4. **Lokales Server**: `npm run build` und `dist/` auf Webserver

## 💡 Tipps & Tricks

- **Schneller Workflow**: Alle Schüler abhaken, dann einzelne rücksetzen wenn nötig
- **Zum Zurücksetzen**: "Zurücksetzen" Button nutzen statt einzeln abzuhaken
- **Suche**: Groß- und Kleinschreibung egal
- **Demo-Daten**: Beim ersten Start automatisch geladen
- **Daten exportieren**: Browser Dev Tools → LocalStorage → schueler-ruecklauf-data

## 📝 Lizenz

Dieses Projekt steht unter der MIT Lizenz.

## 👨‍💻 Entwicklung

Entwickelt mit ❤️ für Lehrkräfte.

Weitere Features geplant:
- 🏫 Multi-Klassen-Support
- 📊 Statistiken & Berichte
- 🌐 Cloud-Synchronisation (optional)
- 📱 Native Mobile App (React Native)

