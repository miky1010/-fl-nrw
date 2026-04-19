// Data for the ÜFL site.
// Live data is loaded from data/news.json and data/teams.json via fetch().
// The arrays below are fallback defaults used only if JSON fetch fails.

// City positions in projection: x = (lon - 5.7) * 22, y = (52.55 - lat) * 32
// viewBox 0 0 90 75
const TEAMS = [
  // Active teams (Saison 2024)
  { id: 'bielefeld-a', name: 'FC Bielefeld Ost', short: 'BIO', city: 'Bielefeld', status: 'active', color: '#0fae4e', x: 56, y: 12, lpos: 'r', founded: 2023, coach: 'M. Keller', players: 22 },
  { id: 'bielefeld-b', name: 'SC Bielefeld West', short: 'BIW', city: 'Bielefeld', status: 'active', color: '#1d4ed8', x: 56, y: 12, lpos: 'r', founded: 2023, coach: 'A. Brand', players: 19, hideLabel: true },
  { id: 'hamm', name: 'SG Hamm United', short: 'HAM', city: 'Hamm', status: 'active', color: '#e11d48', x: 43, y: 21, lpos: 't', founded: 2023, coach: 'T. Vogel', players: 21 },
  { id: 'selm', name: 'Selmer SC', short: 'SEL', city: 'Selm', status: 'active', color: '#f59e0b', x: 36, y: 22, lpos: 't', founded: 2024, coach: 'R. Huber', players: 18 },
  { id: 'waltrop', name: 'SV Waltrop', short: 'WAL', city: 'Waltrop', status: 'active', color: '#8b5cf6', x: 34, y: 24, lpos: 'l', founded: 2023, coach: 'S. Arnold', players: 20 },
  { id: 'borken', name: 'FC Borken Heavy', short: 'BOR', city: 'Borken', status: 'active', color: '#14b8a6', x: 26, y: 16, lpos: 'l', founded: 2024, coach: 'K. Mertens', players: 17 },
  { id: 'schwerte', name: 'Sportfreunde Schwerte', short: 'SCH', city: 'Schwerte', status: 'active', color: '#0fae4e', x: 38, y: 30, lpos: 't', founded: 2023, coach: 'B. Koch', players: 23 },
  { id: 'westhofen', name: 'TuS Westhofen', short: 'WES', city: 'Westhofen', status: 'active', color: '#fbbf24', x: 41, y: 33, lpos: 'r', founded: 2024, coach: 'D. Lang', players: 16 },
  { id: 'hagen', name: 'VfL Hagen Heroes', short: 'HAG', city: 'Hagen', status: 'active', color: '#0ea5e9', x: 35, y: 36, lpos: 'l', founded: 2023, coach: 'P. Wolff', players: 20 },
  { id: 'hemer', name: 'Hemer FC', short: 'HEM', city: 'Hemer', status: 'active', color: '#0fae4e', x: 47, y: 36, lpos: 'r', founded: 2024, coach: 'J. Neuer', players: 18 },

  // New teams (Saison 2025)
  { id: 'duisburg', name: 'MSV Duisburg Ü', short: 'DUI', city: 'Duisburg', status: 'new', color: '#e63946', x: 22, y: 26, lpos: 'l', founded: 2025, coach: '—', players: 15 },
  { id: 'essen', name: 'Essen XL', short: 'ESS', city: 'Essen', status: 'new', color: '#e63946', x: 25, y: 28, lpos: 'b', founded: 2025, coach: '—', players: 14 },
  { id: 'velbert', name: 'Velbert Rhinos', short: 'VEL', city: 'Velbert', status: 'new', color: '#e63946', x: 28, y: 32, lpos: 'b', founded: 2025, coach: '—', players: 16 },
  { id: 'geldern', name: 'Geldern Gladiators', short: 'GEL', city: 'Geldern', status: 'new', color: '#e63946', x: 10, y: 13, lpos: 't', founded: 2025, coach: '—', players: 13 },
  { id: 'herongen', name: 'SV Herongen', short: 'HRG', city: 'Herongen', status: 'new', color: '#e63946', x: 9, y: 18, lpos: 'b', founded: 2025, coach: '—', players: 15 },
  { id: 'menden', name: 'SG Menden Bears', short: 'MEN', city: 'Menden', status: 'new', color: '#e63946', x: 42, y: 37, lpos: 'b', founded: 2025, coach: '—', players: 17 },

  // Building teams (Saison 2025 in Aufbau)
  { id: 'hagen-b', name: 'FC Hagen United', short: 'HGU', city: 'Hagen', status: 'building', color: '#d6ff3a', x: 36, y: 35, lpos: 'l', founded: 2025, coach: '—', players: 9, hideLabel: true },
];

// Standings (fiktiv, Saison 2024/25)
const STANDINGS = [
  { team: 'bielefeld-a', p: 14, w: 11, d: 2, l: 1, gf: 42, ga: 15, pts: 35, form: ['W','W','W','D','W'] },
  { team: 'hamm', p: 14, w: 10, d: 2, l: 2, gf: 38, ga: 18, pts: 32, form: ['W','W','L','W','W'] },
  { team: 'schwerte', p: 14, w: 9, d: 3, l: 2, gf: 34, ga: 19, pts: 30, form: ['D','W','W','W','L'] },
  { team: 'bielefeld-b', p: 14, w: 8, d: 2, l: 4, gf: 29, ga: 22, pts: 26, form: ['W','L','D','W','W'] },
  { team: 'hagen', p: 14, w: 7, d: 3, l: 4, gf: 27, ga: 24, pts: 24, form: ['L','W','D','W','W'] },
  { team: 'waltrop', p: 14, w: 6, d: 4, l: 4, gf: 24, ga: 22, pts: 22, form: ['W','D','L','D','W'] },
  { team: 'selm', p: 14, w: 6, d: 3, l: 5, gf: 23, ga: 25, pts: 21, form: ['L','W','W','L','D'] },
  { team: 'hemer', p: 14, w: 5, d: 3, l: 6, gf: 21, ga: 27, pts: 18, form: ['L','D','W','L','W'] },
  { team: 'borken', p: 14, w: 4, d: 4, l: 6, gf: 19, ga: 26, pts: 16, form: ['D','L','W','D','L'] },
  { team: 'westhofen', p: 14, w: 3, d: 3, l: 8, gf: 17, ga: 32, pts: 12, form: ['L','L','D','W','L'] },
];

// Top scorers
const SCORERS = [
  { name: 'Marco Brandt', team: 'bielefeld-a', goals: 18 },
  { name: 'Jens Körber', team: 'hamm', goals: 15 },
  { name: 'Tobias Klein', team: 'schwerte', goals: 13 },
  { name: 'Patrick Weiss', team: 'hagen', goals: 11 },
  { name: 'Sven Möller', team: 'bielefeld-b', goals: 10 },
];

// News items
const NEWS = [
  {
    id: 1,
    tag: 'Spielbericht',
    tagColor: '#0fae4e',
    date: '12. APR 2026',
    readTime: '3 MIN',
    title: 'Bielefeld Ost krönt sich zum Herbstmeister',
    excerpt: 'Mit einem 4:1-Sieg gegen Hamm sichert sich der FC Bielefeld Ost vorzeitig die Herbstmeisterschaft.',
    placeholder: '16:9 · Foto: Jubel Mannschaft nach Toraktion',
  },
  {
    id: 2,
    tag: 'Neuzugang',
    tagColor: '#e63946',
    date: '08. APR 2026',
    readTime: '2 MIN',
    title: 'Sechs neue Teams starten 2025 in die Saison',
    excerpt: 'Von Duisburg bis Menden — die Liga wächst. Sechs neue Mannschaften bereichern die kommende Spielzeit.',
    placeholder: '16:9 · Foto: Teamaufstellung auf dem Platz',
  },
  {
    id: 3,
    tag: 'Community',
    tagColor: '#d6ff3a',
    date: '02. APR 2026',
    readTime: '4 MIN',
    title: 'ÜFL-Fanfest 2026: Jetzt Tickets sichern',
    excerpt: 'Am 20. Juni trifft sich die gesamte Liga in Hamm zum großen Sommerfest mit Showspiel.',
    placeholder: '16:9 · Foto: Zuschauer am Spielfeldrand',
  },
  {
    id: 4,
    tag: 'Portrait',
    tagColor: '#0fae4e',
    date: '28. MÄR 2026',
    readTime: '6 MIN',
    title: '„Der Ball ist rund, wir auch."',
    excerpt: 'Torjäger Marco Brandt (bestes Beispiel für Ü-Motivation) im Gespräch über Fußball, Gewicht und Teamgeist.',
    placeholder: '16:9 · Portrait-Foto Spieler',
  },
  {
    id: 5,
    tag: 'Spielbericht',
    tagColor: '#0fae4e',
    date: '22. MÄR 2026',
    readTime: '3 MIN',
    title: 'Derby-Nacht in Bielefeld: 3:3 im Stadtduell',
    excerpt: 'Bielefeld Ost und West trennen sich in einem packenden Derby unentschieden. 400 Zuschauer feiern mit.',
    placeholder: '16:9 · Foto: Bielefeld-Derby',
  },
  {
    id: 6,
    tag: 'Ankündigung',
    tagColor: '#e63946',
    date: '15. MÄR 2026',
    readTime: '2 MIN',
    title: 'Trainingslager in Winterberg — Anmeldung offen',
    excerpt: 'Vom 15.–17. Mai bietet die Liga ein gemeinsames Trainingslager mit Coaches und Ernährungsberatung.',
    placeholder: '16:9 · Foto: Trainingsszene',
  },
];

// Helper
const teamById = (id) => (window.__TEAMS || TEAMS).find(t => t.id === id);

// Merge live JSON data with fallback static data
const getTeams = () => window.__TEAMS || TEAMS;
const getNews = () => window.__NEWS || NEWS;
const getSettings = () => window.__SETTINGS || {};

Object.assign(window, { TEAMS, STANDINGS, SCORERS, NEWS, teamById, getTeams, getNews, getSettings });
