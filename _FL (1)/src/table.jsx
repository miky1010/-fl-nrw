// Sortable standings + top scorers

const LeagueTable = () => {
  const [mode, setMode] = React.useState('standings'); // standings | scorers
  const [sortKey, setSortKey] = React.useState('pts');
  const [sortDir, setSortDir] = React.useState('desc');

  const sorted = React.useMemo(() => {
    const arr = [...STANDINGS];
    arr.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      if (av === bv) return b.pts - a.pts;
      return sortDir === 'desc' ? bv - av : av - bv;
    });
    return arr;
  }, [sortKey, sortDir]);

  const handleSort = (k) => {
    if (sortKey === k) setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    else { setSortKey(k); setSortDir('desc'); }
  };

  const ind = (k) => sortKey === k ? (sortDir === 'desc' ? '↓' : '↑') : '↕';

  const cols = [
    { k: 'p', l: 'Sp' },
    { k: 'w', l: 'S' },
    { k: 'd', l: 'U' },
    { k: 'l', l: 'N' },
    { k: 'gf', l: 'Tore' },
    { k: 'ga', l: 'Gegen' },
    { k: 'pts', l: 'Pkt' },
  ];

  return (
    <section id="table" className="table-section">
      <div className="container">
        <div className="table-head">
          <div>
            <div className="section-label">Kapitel 04 · Liga</div>
            <h2 className="display table-title">
              Die <span className="accent">Tabelle.</span><br/>
              Saison 24/25.
            </h2>
          </div>
          <div className="table-toggle">
            <button className={mode === 'standings' ? 'active' : ''} onClick={() => setMode('standings')}>Tabelle</button>
            <button className={mode === 'scorers' ? 'active' : ''} onClick={() => setMode('scorers')}>Torjäger</button>
          </div>
        </div>

        {mode === 'standings' ? (
          <table className="standings">
            <thead>
              <tr>
                <th style={{ width: 50 }}>#</th>
                <th style={{ textAlign: 'left' }}>Mannschaft</th>
                {cols.map(c => (
                  <th
                    key={c.k}
                    className={`sortable${sortKey === c.k ? ' sorted' : ''}`}
                    onClick={() => handleSort(c.k)}
                    style={{ textAlign: 'center' }}
                  >
                    {c.l}<span className="sort-ind">{ind(c.k)}</span>
                  </th>
                ))}
                <th style={{ textAlign: 'center' }}>Form</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((row, i) => {
                const t = teamById(row.team);
                const rank = i + 1;
                return (
                  <tr key={row.team}>
                    <td className={`rank-cell${rank <= 3 ? ' top' : rank >= 9 ? ' bottom' : ''}`}>
                      {String(rank).padStart(2, '0')}
                    </td>
                    <td>
                      <div className="team-cell">
                        <div className="team-cell-crest" style={{ background: t.color }}>{t.short}</div>
                        <span>{t.name}</span>
                      </div>
                    </td>
                    <td className="num-cell" style={{ textAlign: 'center' }}>{row.p}</td>
                    <td className="num-cell" style={{ textAlign: 'center' }}>{row.w}</td>
                    <td className="num-cell" style={{ textAlign: 'center' }}>{row.d}</td>
                    <td className="num-cell" style={{ textAlign: 'center' }}>{row.l}</td>
                    <td className="num-cell" style={{ textAlign: 'center' }}>{row.gf}</td>
                    <td className="num-cell" style={{ textAlign: 'center' }}>{row.ga}</td>
                    <td className="num-cell" style={{ textAlign: 'center', fontWeight: 800, color: 'var(--fg)' }}>{row.pts}</td>
                    <td>
                      <div className="form-cell" style={{ justifyContent: 'center' }}>
                        {row.form.map((f, k) => (
                          <span key={k} className={`form-dot form-${f}`}>{f}</span>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <table className="standings">
            <thead>
              <tr>
                <th style={{ width: 50 }}>#</th>
                <th style={{ textAlign: 'left' }}>Spieler</th>
                <th style={{ textAlign: 'left' }}>Team</th>
                <th style={{ textAlign: 'center' }}>Tore</th>
                <th style={{ textAlign: 'center' }}>Schnitt / Spiel</th>
              </tr>
            </thead>
            <tbody>
              {SCORERS.map((s, i) => {
                const t = teamById(s.team);
                const stand = STANDINGS.find(x => x.team === s.team);
                const avg = (s.goals / (stand?.p || 14)).toFixed(2);
                return (
                  <tr key={s.name}>
                    <td className={`rank-cell${i === 0 ? ' top' : ''}`}>{String(i + 1).padStart(2, '0')}</td>
                    <td style={{ fontWeight: 600 }}>{s.name}</td>
                    <td>
                      <div className="team-cell">
                        <div className="team-cell-crest" style={{ background: t.color }}>{t.short}</div>
                        <span style={{ fontWeight: 400 }}>{t.name}</span>
                      </div>
                    </td>
                    <td className="num-cell" style={{ textAlign: 'center', fontSize: 20, fontWeight: 800, color: 'var(--green)' }}>{s.goals}</td>
                    <td className="num-cell" style={{ textAlign: 'center' }}>{avg}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        <div style={{ marginTop: 20, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', letterSpacing: '0.08em' }}>
          Spieltag 14/18 · Stand {new Date().toLocaleDateString('de-DE')} · Daten-Demo
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { LeagueTable });
