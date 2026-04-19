// Shared small components & icons

const Logo = ({ size = 40 }) => (
  <img
    src="assets/ufl-logo.png"
    alt="ÜFL Logo"
    width={size}
    height={size}
    style={{ display: 'block', width: size, height: size, objectFit: 'contain' }}
  />
);

const IconSun = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

const IconMoon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const Nav = ({ theme, setTheme }) => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['Liga', '#about'],
    ['Mitmachen', '#mitmachen'],
    ['Mannschaften', '#map'],
    ['Tabelle', '#table'],
    ['News', '#news'],
    ['Galerie', '#gallery'],
    ['BMI', '#bmi'],
  ];

  return (
    <nav className="nav" style={{ boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.4)' : 'none' }}>
      <a href="#top" className="nav-brand">
        <Logo size={40} />
        <div className="nav-name">
          ÜFL<small>NRW · Est. 2023</small>
        </div>
      </a>
      <div className="nav-links">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="nav-link">{label}</a>
        ))}
        <button className="nav-theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Theme wechseln">
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </button>
        <a href="#donate" className="nav-cta">Spenden</a>
      </div>
    </nav>
  );
};

const Marquee = () => {
  const items = ['Runter von der Couch', 'Rauf auf den Platz', 'BMI 31+', '16 Teams', '11 Städte in NRW', 'Saison 2025 startet', 'Fairplay · Freundschaft · Fußball'];
  const fullRow = (
    <span>
      {items.map((t, i) => (
        <React.Fragment key={i}>
          {t}
          <span className="marquee-dot" />
        </React.Fragment>
      ))}
    </span>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {fullRow}
        {fullRow}
        {fullRow}
        {fullRow}
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Logo size={44} />
            <div className="nav-name" style={{ fontSize: 28 }}>
              ÜFL<small>NRW · Est. 2023</small>
            </div>
          </div>
          <p>Die Übergewichtigen Fussball Liga NRW — Fußball für alle, mit BMI 31 und mehr. Gegründet in Nordrhein-Westfalen.</p>
        </div>
        <div>
          <h4>Liga</h4>
          <ul>
            <li><a href="#about">Über uns</a></li>
            <li><a href="#mitmachen">Mitmachen</a></li>
            <li><a href="#map">Mannschaften</a></li>
            <li><a href="#table">Tabelle</a></li>
          </ul>
        </div>
        <div>
          <h4>Community</h4>
          <ul>
            <li><a href="#news">News</a></li>
            <li><a href="#contact">Kontakt</a></li>
            <li><a href="#donate">Spenden</a></li>
            <li><a href="#">Presse</a></li>
          </ul>
        </div>
        <div>
          <h4>Rechtliches</h4>
          <ul>
            <li><a href="#">Impressum</a></li>
            <li><a href="#">Datenschutz</a></li>
            <li><a href="#">AGB</a></li>
            <li><a href="#">Cookies</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2023–2026 ÜFL NRW. Alle Rechte vorbehalten.</div>
        <div className="footer-bottom-right">
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">Facebook</a>
        </div>
      </div>
    </div>
  </footer>
);

Object.assign(window, { Logo, IconSun, IconMoon, Nav, Marquee, Footer });
