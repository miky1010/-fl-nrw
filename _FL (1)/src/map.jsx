// Interactive NRW map with team pins + team cards grid.
// Projection: x = (lon - 5.7) * 22, y = (52.55 - lat) * 32. ViewBox tuned to 0 0 90 75.
// Outline approximates the real NRW border using ~70 real lat/lon vertices.

// Projected outline (clockwise from NE-ish corner)
const NRW_PATH = [
  "M 60,2",   // Minden (NE top, lon 8.9 lat 52.29)
  "L 63,4",   // Bad Oeynhausen
  "L 65,8",   // Detmold area
  "L 70,14",  // Höxter (E)
  "L 72,20",  // Warburg
  "L 70,24",  // Marsberg
  "L 72,30",  // Brilon
  "L 68,36",  // Winterberg
  "L 64,42",  // Siegen area
  "L 60,46",  // Siegen city
  "L 54,50",  // Kreuztal / southern point
  "L 50,52",  // Wittgenstein bottom
  "L 44,50",  // Altenkirchen
  "L 38,48",  // Westerwald (out)
  "L 34,44",  // Bonn/Rhein
  "L 30,42",  // Euskirchen
  "L 24,38",  // Eifel
  "L 18,34",  // Monschau
  "L 12,30",  // Aachen (SW corner)
  "L 10,26",  // Aachen north
  "L 8,22",   // west border nach Heinsberg
  "L 6,18",   // Mönchengladbach edge
  "L 4,14",   // Grenze zu NL Süd
  "L 3,10",   // Niederrhein flat
  "L 5,6",    // Geldern / Straelen
  "L 8,4",    // Kleve
  "L 12,2",   // Kleve nord (NW)
  "L 18,2",   // Emmerich
  "L 24,4",   // Bocholt
  "L 28,4",   // Borken
  "L 34,3",   // Münsterland (nördlichster Zipfel)
  "L 40,4",   // Steinfurt
  "L 46,3",   // Ibbenbüren
  "L 52,3",   // Rheine / Lengerich
  "L 56,3",   // Minden Umland
  "L 60,2 Z", // back to Minden
].join(" ");

const NRWMap = () => {
  const [selected, setSelected] = React.useState(null);
  const [filter, setFilter] = React.useState('all');
  const [teams, setTeams] = React.useState(getTeams());

  React.useEffect(() => {
    window.onDataReady(() => setTeams(getTeams()));
  }, []);

  const filtered = React.useMemo(() => {
    if (filter === 'all') return teams;
    return teams.filter(t => t.status === filter);
  }, [filter, teams]);

  const selectedTeam = selected ? teamById(selected) : null;

  const statusColor = (s) => s === 'active' ? '#0fae4e' : s === 'new' ? '#e63946' : '#d6ff3a';
  const statusLabel = (s) => s === 'active' ? 'Saison 2024 aktiv' : s === 'new' ? 'Neu · Saison 2025' : 'Im Aufbau';
  const statusTag = (s) => s === 'active' ? 'tag-active' : s === 'new' ? 'tag-new' : 'tag-building';
  const statusTagLbl = (s) => s === 'active' ? 'Aktiv' : s === 'new' ? 'Neu' : 'Aufbau';

  const labelOffset = (lpos) => {
    switch (lpos) {
      case 'l': return { dx: -2, dy: 0.5, anchor: 'end' };
      case 'r': return { dx: 2,  dy: 0.5, anchor: 'start' };
      case 't': return { dx: 0,  dy: -2,  anchor: 'middle' };
      case 'b': return { dx: 0,  dy: 3.2, anchor: 'middle' };
      default:  return { dx: 2,  dy: 0.5, anchor: 'start' };
    }
  };

  return (
    <section id="map" className="map-section">
      <div className="container">
        <div className="map-head">
          <div>
            <div className="section-label">Kapitel 03 · Mannschaften</div>
            <h2 className="display map-title">
              <span className="accent-2">16 Teams.</span><br/>
              <span className="accent">11 Städte.</span><br/>
              Ein Bundesland.
            </h2>
          </div>
          <div className="map-legend">
            <button className="map-legend-item" onClick={() => setFilter('active')} style={{ cursor: 'pointer', background: 'none', border: 'none', color: filter === 'active' ? 'var(--fg)' : 'var(--fg-dim)' }}>
              <span className="map-legend-dot" style={{ background: '#0fae4e' }} />Aktiv
            </button>
            <button className="map-legend-item" onClick={() => setFilter('new')} style={{ cursor: 'pointer', background: 'none', border: 'none', color: filter === 'new' ? 'var(--fg)' : 'var(--fg-dim)' }}>
              <span className="map-legend-dot" style={{ background: '#e63946' }} />Neu 2025
            </button>
            <button className="map-legend-item" onClick={() => setFilter('building')} style={{ cursor: 'pointer', background: 'none', border: 'none', color: filter === 'building' ? 'var(--fg)' : 'var(--fg-dim)' }}>
              <span className="map-legend-dot" style={{ background: '#d6ff3a' }} />Aufbau
            </button>
            <button className="map-legend-item" onClick={() => setFilter('all')} style={{ cursor: 'pointer', background: 'none', border: 'none', color: filter === 'all' ? 'var(--fg)' : 'var(--fg-dim)' }}>
              Alle
            </button>
          </div>
        </div>

        <div className="map-wrap">
          <div className="map-canvas">
            <svg viewBox="0 0 90 55" className="map-svg" preserveAspectRatio="xMidYMid meet">
              <defs>
                <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
                  <path d="M 4 0 L 0 0 0 4" fill="none" stroke="var(--line)" strokeWidth="0.12" />
                </pattern>
                <filter id="labelShadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="0" stdDeviation="0.4" floodColor="var(--bg)" floodOpacity="1" />
                  <feDropShadow dx="0" dy="0" stdDeviation="0.4" floodColor="var(--bg)" floodOpacity="1" />
                </filter>
              </defs>
              <rect width="90" height="55" fill="url(#grid)" />

              {/* NRW outline */}
              <path
                d={NRW_PATH}
                fill="var(--bg)"
                stroke="var(--fg-dim)"
                strokeWidth="0.4"
                strokeLinejoin="round"
              />

              {/* Rhein (approximate) */}
              <path d="M 20,8 Q 22,18 26,24 Q 30,30 32,36 Q 34,42 36,48" fill="none" stroke="#3b82f6" strokeWidth="0.35" opacity="0.55" strokeLinecap="round" />
              {/* Ruhr */}
              <path d="M 26,30 Q 34,32 42,33 Q 50,34 58,34" fill="none" stroke="#3b82f6" strokeWidth="0.3" opacity="0.45" strokeLinecap="round" />

              {/* Watermark */}
              <text x="45" y="52" textAnchor="middle" fontSize="3" fontFamily="var(--font-display)" fill="var(--fg-muted)" opacity="0.4" letterSpacing="0.4">NORDRHEIN-WESTFALEN</text>

              {/* Pins + labels */}
              {filtered.map(team => {
                const isSel = selected === team.id;
                const off = labelOffset(team.lpos || 'r');
                return (
                  <g key={team.id} className={`map-pin${isSel ? ' active' : ''}`} onClick={() => setSelected(team.id)} onMouseEnter={() => setSelected(team.id)}>
                    <circle cx={team.x} cy={team.y} r={isSel ? 2.4 : 1.8} fill={statusColor(team.status)} opacity="0.25" />
                    <circle cx={team.x} cy={team.y} r="1" fill={statusColor(team.status)} stroke="var(--bg)" strokeWidth="0.3" />
                    {!team.hideLabel && (
                      <text
                        x={team.x + off.dx}
                        y={team.y + off.dy}
                        textAnchor={off.anchor}
                        fontSize="1.9"
                        fontFamily="var(--font-sans)"
                        fontWeight="700"
                        fill="var(--fg)"
                        filter="url(#labelShadow)"
                        style={{ pointerEvents: 'none' }}
                      >
                        {team.city}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div style={{ position: 'absolute', top: 16, left: 16, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-muted)', letterSpacing: '0.1em' }}>
              NRW · ÜFL-ÜBERSICHT · MAP 1.0
            </div>
            <div style={{ position: 'absolute', bottom: 16, right: 16, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-muted)' }}>
              {filtered.length} / {teams.length} TEAMS
            </div>
          </div>

          <div className="team-panel">
            <div className="team-panel-head">
              <h3>{selectedTeam ? 'Team-Info' : 'Tipp'}</h3>
              <span className="mono" style={{ fontSize: 11, color: 'var(--fg-muted)' }}>
                {selectedTeam ? `#${String(teams.indexOf(selectedTeam) + 1).padStart(2, '0')}` : 'Hover →'}
              </span>
            </div>
            {selectedTeam ? (
              <div className="team-selected">
                <div className="team-crest" style={{ background: selectedTeam.color }}>
                  {selectedTeam.short}
                </div>
                <div className="display team-name">{selectedTeam.name}</div>
                <div className="team-city">📍 {selectedTeam.city}, NRW</div>
                <div style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, display: 'inline-block', background: `color-mix(in oklab, ${statusColor(selectedTeam.status)} 20%, transparent)`, color: statusColor(selectedTeam.status), fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {statusLabel(selectedTeam.status)}
                </div>
                <div className="team-meta">
                  <div className="team-meta-item">
                    <div className="team-meta-label">Gegründet</div>
                    <div className="team-meta-value">{selectedTeam.founded}</div>
                  </div>
                  <div className="team-meta-item">
                    <div className="team-meta-label">Spieler</div>
                    <div className="team-meta-value">{selectedTeam.players}</div>
                  </div>
                  <div className="team-meta-item">
                    <div className="team-meta-label">Trainer</div>
                    <div className="team-meta-value" style={{ fontSize: 14 }}>{selectedTeam.coach}</div>
                  </div>
                  <div className="team-meta-item">
                    <div className="team-meta-label">Status</div>
                    <div className="team-meta-value" style={{ fontSize: 14, color: statusColor(selectedTeam.status) }}>●</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="team-empty">
                Bewege den Mauszeiger über eine Stadt oder klicke einen Pin, um Team-Details zu sehen.
              </div>
            )}
          </div>
        </div>

        <div className="teams-grid">
          {filtered.map(t => (
            <div
              key={t.id}
              className={`team-card${t.status === 'new' ? ' new' : ''}`}
              onClick={() => setSelected(t.id)}
            >
              <div className="team-card-crest" style={{ background: t.color }}>{t.short}</div>
              <div className="team-card-info">
                <div className="team-card-name">{t.name}</div>
                <div className="team-card-city">{t.city}</div>
              </div>
              <span className={`team-card-tag ${statusTag(t.status)}`}>{statusTagLbl(t.status)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { NRWMap });
