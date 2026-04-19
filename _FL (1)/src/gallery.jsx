// Photo + Video gallery section

const GALLERY_ITEMS = [
  { type: 'photo', tag: 'Spieltag', color: '#0fae4e', caption: 'Bielefeld Ost vs. Hamm · Anpfiff', meta: 'Foto · 16:9' },
  { type: 'video', tag: 'Highlight', color: '#e63946', caption: '4:1 — Die Tore des Derbys', meta: 'Video · 2:34' },
  { type: 'photo', tag: 'Training', color: '#d6ff3a', caption: 'Aufwärmrunde beim SV Waltrop', meta: 'Foto · 4:3' },
  { type: 'photo', tag: 'Team', color: '#0fae4e', caption: 'Mannschaftsfoto Schwerte 2025', meta: 'Foto · 16:9' },
  { type: 'video', tag: 'Portrait', color: '#e63946', caption: 'Marco Brandt im Porträt', meta: 'Video · 4:12' },
  { type: 'photo', tag: 'Fans', color: '#0fae4e', caption: 'Zuschauer am Spielfeldrand', meta: 'Foto · 3:2' },
  { type: 'video', tag: 'Fanfest', color: '#d6ff3a', caption: 'Sommerfest 2025 Aftermovie', meta: 'Video · 1:48' },
  { type: 'photo', tag: 'Pokal', color: '#e63946', caption: 'Saisonabschluss-Feier', meta: 'Foto · 16:9' },
];

const FILTERS = [
  { k: 'all', l: 'Alles' },
  { k: 'photo', l: 'Fotos' },
  { k: 'video', l: 'Videos' },
];

const PlayIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="14" fill="white" fillOpacity="0.95" />
    <path d="M11 9 L20 14 L11 19 Z" fill="#0a0a0a" />
  </svg>
);

const Gallery = () => {
  const [filter, setFilter] = React.useState('all');
  const [lightbox, setLightbox] = React.useState(null);

  const items = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.type === filter);

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="gallery-head">
          <div>
            <div className="section-label">Kapitel 05b · Galerie</div>
            <h2 className="display gallery-title">
              Aus dem <span className="accent">Stadion.</span><br/>
              In dein <span className="accent-2">Feed.</span>
            </h2>
          </div>
          <div className="gallery-filters">
            {FILTERS.map(f => (
              <button
                key={f.k}
                className={`gallery-filter${filter === f.k ? ' active' : ''}`}
                onClick={() => setFilter(f.k)}
              >
                {f.l}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery-grid">
          {items.map((it, i) => (
            <button
              key={i}
              className={`gallery-tile gallery-tile-${(i % 5) + 1} ${it.type}`}
              onClick={() => setLightbox(it)}
            >
              <div className="gallery-tile-inner" style={{ backgroundColor: it.color + '20' }}>
                <div className="gallery-placeholder">
                  <div className="gallery-placeholder-grid" />
                  <span className="gallery-placeholder-label">{it.meta}</span>
                </div>
                <span className="gallery-tag" style={{ background: it.color, color: it.color === '#d6ff3a' ? '#0a0a0a' : 'white' }}>
                  {it.tag}
                </span>
                {it.type === 'video' && (
                  <div className="gallery-play">
                    <PlayIcon />
                  </div>
                )}
                <div className="gallery-caption">{it.caption}</div>
              </div>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 32, textAlign: 'center' }}>
          <a href="#" className="btn btn-ghost btn-arrow">Mehr auf Instagram</a>
        </div>
      </div>

      {lightbox && (
        <div className="gallery-lightbox" onClick={() => setLightbox(null)}>
          <div className="gallery-lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="gallery-lightbox-close" onClick={() => setLightbox(null)}>×</button>
            <div className="gallery-lightbox-media" style={{ backgroundColor: lightbox.color + '20' }}>
              <div className="gallery-placeholder" style={{ position: 'relative', width: '100%', height: '100%' }}>
                <div className="gallery-placeholder-grid" />
                <span className="gallery-placeholder-label">{lightbox.meta}</span>
              </div>
              {lightbox.type === 'video' && (
                <div className="gallery-play gallery-play-lg"><PlayIcon /></div>
              )}
            </div>
            <div className="gallery-lightbox-meta">
              <span className="gallery-tag" style={{ background: lightbox.color, color: lightbox.color === '#d6ff3a' ? '#0a0a0a' : 'white' }}>
                {lightbox.tag}
              </span>
              <div className="display" style={{ fontSize: 32, marginTop: 12 }}>{lightbox.caption}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-muted)', marginTop: 4, letterSpacing: '0.08em' }}>{lightbox.meta}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

Object.assign(window, { Gallery });
