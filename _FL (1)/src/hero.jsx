// Hero sections — 3 layout variants

const HeroA = () => (
  <section id="top" className="hero hero-a">
    <div className="hero-grid-bg" />
    <img src="assets/ufl-logo.png" alt="" aria-hidden="true" className="hero-logo-decor" />
    <div className="hero-inner">
      <div className="hero-badges">
        <span className="badge badge-live"><span className="dot" />Saison 2025 läuft</span>
        <span className="badge">16 Teams</span>
        <span className="badge">11 Städte</span>
        <span className="badge">BMI 31+</span>
      </div>
      <h1 className="display hero-title">
        <span className="line">Runter</span>
        <span className="line">von der <span className="accent-2">Couch.</span></span>
        <span className="line">Rauf auf den <span className="accent">Platz.</span></span>
      </h1>
      <div className="hero-sub">
        <div className="hero-tagline">
          Die Liga für alle, die Fußball lieben — <em>unabhängig von Gewicht oder Fitnesslevel.</em>
        </div>
        <div className="hero-ctas">
          <a href="#mitmachen" className="btn btn-primary btn-arrow">Mitmachen</a>
          <a href="#map" className="btn btn-ghost">Mannschaften</a>
        </div>
      </div>
    </div>
  </section>
);

const HeroB = () => (
  <section id="top" className="hero hero-b">
    <div className="hero-grid-bg" />
    <div className="split">
      <div className="split-left">
        <div className="hero-badges">
          <span className="badge badge-live"><span className="dot" />Saison 2025 läuft</span>
          <span className="badge">Est. 2023</span>
        </div>
        <h1 className="display hero-title">
          Über<span className="accent">gewichtige</span> Fussball Liga
        </h1>
        <div className="hero-tagline" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 2.2vw, 30px)', color: 'var(--fg-dim)' }}>
          Runter von der Couch · Rauf auf den Platz
        </div>
        <div className="hero-ctas" style={{ display: 'flex', gap: 12 }}>
          <a href="#mitmachen" className="btn btn-primary btn-arrow">Mitmachen</a>
          <a href="#map" className="btn btn-ghost">Mannschaften</a>
        </div>
      </div>
      <div className="split-right">
        <img src="assets/ufl-logo.png" alt="" aria-hidden="true" className="hero-b-logo" />
        <div className="big-num">16</div>
        <div className="right-content">
          <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 12 }}>
            Teams in NRW
          </div>
          <div className="display" style={{ fontSize: 48, lineHeight: 0.9, marginBottom: 16 }}>
            Für jeden Ü-Kicker das richtige Team.
          </div>
          <div style={{ fontSize: 14, opacity: 0.9, lineHeight: 1.5 }}>
            Von Bielefeld bis Geldern, von Duisburg bis Hemer — die ÜFL wächst in ganz Nordrhein-Westfalen.
          </div>
        </div>
      </div>
    </div>
  </section>
);

const HeroC = () => (
  <section id="top" className="hero hero-c">
    <div className="hero-grid-bg" />
    <div className="hero-inner">
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
        <img src="assets/ufl-logo.png" alt="ÜFL Logo" style={{ width: 56, height: 56, objectFit: 'contain' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
        <div className="hero-badges">
          <span className="badge badge-live"><span className="dot" />LIVE · Saison 2025</span>
          <span className="badge">BMI 31+ · Ab 18 · Alle Geschlechter</span>
        </div>
      </div>
      <h1 className="display hero-title">
        Runter von der Couch.<br/>
        <span className="accent">Rauf auf den Platz.</span>
      </h1>
      <div className="hero-tagline">
        Die Übergewichtigen Fussball Liga · Nordrhein-Westfalen
      </div>
      <div className="hero-ctas">
        <a href="#mitmachen" className="btn btn-primary btn-arrow">Mitmachen</a>
        <a href="#bmi" className="btn btn-ghost">BMI-Rechner</a>
      </div>
      <div className="stats-row">
        <div className="stat-item">
          <div className="stat-num">16</div>
          <div className="stat-lbl">Mannschaften</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">11</div>
          <div className="stat-lbl">Städte</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">300+</div>
          <div className="stat-lbl">Aktive Spieler</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">2023</div>
          <div className="stat-lbl">Gegründet</div>
        </div>
      </div>
    </div>
  </section>
);

const Hero = ({ variant }) => {
  if (variant === 'b') return <HeroB />;
  if (variant === 'c') return <HeroC />;
  return <HeroA />;
};

Object.assign(window, { Hero });
