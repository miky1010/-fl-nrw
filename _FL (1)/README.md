# ÜFL NRW — Webseite

**Übergewichtige Fussball Liga Nordrhein-Westfalen**

---

## 🚀 Netlify Deployment (Drag & Drop)

1. Gehe zu [netlify.com](https://netlify.com) und erstelle ein kostenloses Konto
2. Klicke auf **"Add new site"** → **"Deploy manually"**
3. Ziehe den **gesamten Projektordner** in das Netlify-Fenster
4. Fertig — deine Seite ist online!

---

## ✏️ Inhalte bearbeiten (Decap CMS)

Nach dem Deployment kannst du Inhalte einfach im Browser bearbeiten:

### Einmalige Einrichtung (5 Minuten):

1. **Netlify Identity aktivieren:**
   - In Netlify: **Site settings** → **Identity** → **Enable Identity**
   - Unter **Registration** → **Invite only** auswählen
   - Unter **Services** → **Git Gateway** → **Enable Git Gateway**

2. **Dich selbst einladen:**
   - Identity → **Invite users** → deine E-Mail eingeben
   - E-Mail öffnen → Link klicken → Passwort setzen

3. **CMS öffnen:**
   - Gehe zu `https://DEINE-SEITE.netlify.app/admin/`
   - Mit deiner E-Mail + Passwort einloggen
   - Fertig!

### Was du im CMS bearbeiten kannst:

| Bereich | Was |
|---|---|
| **News-Artikel** | Titel, Text, Datum, Kategorie, Fotos |
| **Mannschaften** | Name, Stadt, Trainer, Spieleranzahl, Status |
| **Website-Einstellungen** | Slogan, Kontakt, Social-Media-Links |

### Fotos hochladen:
Im CMS einfach beim News-Artikel auf **"Bild auswählen"** klicken → Foto hochladen → wird automatisch eingebunden.

---

## 📁 Projektstruktur

```
uefl-nrw/
├── index.html              ← Haupt-HTML
├── styles.css              ← Alle Styles
├── netlify.toml            ← Netlify-Konfiguration
├── admin/
│   ├── index.html          ← CMS-Interface
│   └── config.yml          ← CMS-Konfiguration
├── assets/
│   ├── ufl-logo.png        ← Liga-Logo
│   └── uploads/            ← Hochgeladene Fotos (via CMS)
├── data/
│   ├── news.json           ← News-Artikel (via CMS editierbar)
│   ├── teams.json          ← Mannschaften (via CMS editierbar)
│   └── settings.json       ← Website-Einstellungen (via CMS editierbar)
└── src/
    ├── data.jsx            ← Tabellen, Statistiken (Code)
    ├── components.jsx      ← Navigation, Footer
    ├── hero.jsx            ← Hero-Bereich
    ├── sections.jsx        ← Über uns, Mitmachen, Spenden, Formular
    ├── map.jsx             ← Interaktive NRW-Karte
    ├── table.jsx           ← Liga-Tabelle
    ├── news.jsx            ← News-Karussell
    ├── gallery.jsx         ← Foto & Video Galerie
    ├── bmi.jsx             ← BMI-Rechner
    └── app.jsx             ← App-Root, Tweaks
```

---

## 🎨 Häufige Anpassungen (direkt im Code)

### Farben ändern → `styles.css` (ganz oben):
```css
--green: #0fae4e;   /* Hauptgrün */
--red: #e63946;     /* Hauptrot */
--lime: #d6ff3a;    /* Akzent */
```

### Tabellenstände ändern → `src/data.jsx`:
```js
const STANDINGS = [ ... ]; // Punkte, Siege, etc.
```

### Torjäger ändern → `src/data.jsx`:
```js
const SCORERS = [ ... ];
```

---

## 🌐 Eigene Domain verbinden

1. Domain kaufen (z.B. bei INWX, Namecheap, Strato)
2. Netlify: **Site settings** → **Domain management** → **Add custom domain**
3. DNS beim Domain-Anbieter setzen (Netlify zeigt dir genau welche)

---

*Erstellt mit ❤️ für die ÜFL NRW · April 2026*
