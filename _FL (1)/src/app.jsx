// App root with Tweaks (hero variant + light/dark)

const TWEAKS_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroVariant": "a",
  "theme": "dark"
}/*EDITMODE-END*/;

const App = () => {
  const [tweaks, setTweaks] = React.useState(() => {
    try {
      const saved = localStorage.getItem('ufl-tweaks');
      return saved ? { ...TWEAKS_DEFAULTS, ...JSON.parse(saved) } : TWEAKS_DEFAULTS;
    } catch { return TWEAKS_DEFAULTS; }
  });
  const [editMode, setEditMode] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', tweaks.theme);
    localStorage.setItem('ufl-tweaks', JSON.stringify(tweaks));
  }, [tweaks]);

  // Host bridge for tweaks toggle
  React.useEffect(() => {
    const handler = (e) => {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === '__activate_edit_mode') setEditMode(true);
      else if (e.data.type === '__deactivate_edit_mode') setEditMode(false);
    };
    window.addEventListener('message', handler);
    try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch {}
    return () => window.removeEventListener('message', handler);
  }, []);

  const updateTweak = (k, v) => {
    setTweaks(t => {
      const next = { ...t, [k]: v };
      try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*'); } catch {}
      return next;
    });
  };

  const setTheme = (t) => updateTweak('theme', t);

  return (
    <React.Fragment>
      <Nav theme={tweaks.theme} setTheme={setTheme} />
      <Hero variant={tweaks.heroVariant} />
      <Marquee />
      <About />
      <Values />
      <Mitmachen />
      <NRWMap />
      <LeagueTable />
      <NewsCarousel />
      <Gallery />
      <BMICalc />
      <ContactForm />
      <Donate />
      <Footer />
      {editMode && (
        <div className="tweaks-panel">
          <div className="tweaks-title">
            Tweaks
            <span className="mono" style={{ fontSize: 10, color: 'var(--fg-muted)', letterSpacing: '0.1em' }}>LIVE</span>
          </div>
          <div className="tweaks-group">
            <div className="tweaks-label">Hero-Layout</div>
            <div className="tweaks-segmented">
              <button className={tweaks.heroVariant === 'a' ? 'active' : ''} onClick={() => updateTweak('heroVariant', 'a')}>A · Stack</button>
              <button className={tweaks.heroVariant === 'b' ? 'active' : ''} onClick={() => updateTweak('heroVariant', 'b')}>B · Split</button>
              <button className={tweaks.heroVariant === 'c' ? 'active' : ''} onClick={() => updateTweak('heroVariant', 'c')}>C · Stats</button>
            </div>
          </div>
          <div className="tweaks-group">
            <div className="tweaks-label">Theme</div>
            <div className="tweaks-toggle">
              <button className={tweaks.theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')}>
                <IconMoon /> Dark
              </button>
              <button className={tweaks.theme === 'light' ? 'active' : ''} onClick={() => setTheme('light')}>
                <IconSun /> Light
              </button>
            </div>
          </div>
        </div>
      )}
    </React.Fragment>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
