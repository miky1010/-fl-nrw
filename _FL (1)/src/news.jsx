// News carousel

const NewsCarousel = () => {
  const [idx, setIdx] = React.useState(0);
  const [news, setNews] = React.useState(getNews());
  const trackRef = React.useRef(null);
  const [visibleCount, setVisibleCount] = React.useState(3);

  React.useEffect(() => {
    window.onDataReady(() => setNews(getNews()));
  }, []);

  React.useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w < 700) setVisibleCount(1);
      else if (w < 1100) setVisibleCount(2);
      else setVisibleCount(3);
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  const maxIdx = Math.max(0, NEWS.length - visibleCount);
  const clampedIdx = Math.min(idx, maxIdx);
  const cardW = 380 + 20;
  const offset = -clampedIdx * cardW;

  return (
    <section id="news" className="news-section">
      <div className="container">
        <div className="news-head">
          <div>
            <div className="section-label">Kapitel 05 · Aktuelles</div>
            <h2 className="display news-title">
              Aus der <span className="accent">Liga.</span>
            </h2>
          </div>
          <div className="carousel-ctrls">
            <button className="carousel-btn" onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={clampedIdx === 0} aria-label="Zurück">←</button>
            <button className="carousel-btn" onClick={() => setIdx(i => Math.min(maxIdx, i + 1))} disabled={clampedIdx >= maxIdx} aria-label="Weiter">→</button>
          </div>
        </div>

        <div className="carousel-wrap">
          <div className="carousel-track" ref={trackRef} style={{ transform: `translateX(${offset}px)` }}>
            {news.map(n => (
              <article key={n.id} className="news-card">
                <div className="news-img">
                  <div className="news-img-placeholder">
                    <span>{n.placeholder}</span>
                  </div>
                  <span className="news-tag" style={{ background: n.tagColor, color: n.tagColor === '#d6ff3a' ? '#0a0a0a' : 'white' }}>
                    {n.tag}
                  </span>
                </div>
                <div className="news-body">
                  <div className="news-meta">
                    <span>{n.date}</span>
                    <span>·</span>
                    <span>{n.readTime} LESEZEIT</span>
                  </div>
                  <h3 className="display">{n.title}</h3>
                  <p className="news-excerpt">{n.excerpt}</p>
                  <div className="news-read">Weiterlesen →</div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center', gap: 6 }}>
          {Array.from({ length: Math.max(1, news.length - visibleCount + 1) }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              style={{
                width: i === clampedIdx ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === clampedIdx ? 'var(--fg)' : 'var(--fg-muted)',
                transition: 'all 0.2s',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { NewsCarousel });
