// About, Values, Mitmachen, Donate, Form sections

const About = () => (
  <section id="about" className="about">
    <div className="container">
      <div className="about-grid">
        <div>
          <div className="section-label">Kapitel 01 · Über uns</div>
          <h2 className="display about-title">
            Keine<br/>
            <span className="accent">Perfektion.</span><br/>
            Nur Fußball.
          </h2>
        </div>
        <div className="about-body">
          <p className="lead">
            Die <strong>Übergewichtige Fußball Liga</strong>, gegründet 2023, bietet eine Plattform für alle Fußballfans — hier zählt nicht der Sport allein, sondern <strong>Spaß, Teamgeist und Bewegung</strong>.
          </p>
          <p>
            Bei uns geht es nicht um Schnelligkeit oder Perfektion, sondern um den gemeinsamen Weg zu mehr Aktivität, Freundschaft und Fairplay. Unabhängig davon, ob du Anfänger oder erfahrener Spieler bist — jeder, der Lust hat, den Ball zu spielen, ist willkommen.
          </p>
          <p>
            Wir möchten gemeinsam zeigen, dass <strong>Fußball für alle zugänglich ist</strong> — unabhängig von Gewicht oder Fitnesslevel.
          </p>
          <div className="about-pills">
            <span className="pill">👥 Inklusiv</span>
            <span className="pill">🤝 Fairplay</span>
            <span className="pill">🌍 Gemeinnützig</span>
            <span className="pill">⚽ Amateurliga</span>
            <span className="pill">📍 Ganz NRW</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Values = () => {
  const values = [
    { n: '01', t: 'Spaß', d: 'Der Ball ist rund, wir auch — aber Fußball bleibt Fußball. Mit Grinsen im Gesicht.' },
    { n: '02', t: 'Teamgeist', d: 'Keiner wird allein gelassen. Zusammenhalt auf und neben dem Platz.' },
    { n: '03', t: 'Fairplay', d: 'Respekt gewinnt jedes Spiel. Kein Ellenbogen, kein Auslachen — Punkt.' },
    { n: '04', t: 'Bewegung', d: 'Vom Sofa zum Spielfeld. Jeder Schritt zählt, jede Woche ein kleines Stück weiter.' },
  ];
  return (
    <section className="values">
      <div className="container">
        <div className="values-grid">
          {values.map(v => (
            <div key={v.n} className="value-card">
              <div className="value-num">/{v.n}</div>
              <div className="display value-title">{v.t}</div>
              <div className="value-desc">{v.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Mitmachen = () => (
  <section id="mitmachen" className="mitmachen">
    <div className="container">
      <div className="mitmachen-inner">
        <div>
          <div className="section-label">Kapitel 02 · Mitmachen</div>
          <h2 className="display mitmachen-headline">
            Probier's<br/>
            <span className="accent">aus.</span><br/>
            Mach mit.
          </h2>
        </div>
        <div>
          <div className="steps">
            <div className="step">
              <div className="step-num">01</div>
              <div>
                <h3>BMI checken</h3>
                <p>Ab einem BMI von 31 bist du bei uns genau richtig. Kein Foto, keine Waage, keine Ausreden — einfach nur Fußball.</p>
              </div>
              <div className="step-icon">→ BMI</div>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <div>
                <h3>Team finden</h3>
                <p>Wähle ein Team in deiner Nähe. 16 Mannschaften in 11 Städten quer durch NRW — von Geldern bis Bielefeld.</p>
              </div>
              <div className="step-icon">→ MAP</div>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <div>
                <h3>Anmelden</h3>
                <p>Schreib uns kurz. Wir vermitteln dich direkt an den Teamchef — und du bist beim nächsten Training dabei.</p>
              </div>
              <div className="step-icon">→ FORM</div>
            </div>
            <div className="step">
              <div className="step-num">04</div>
              <div>
                <h3>Spielen</h3>
                <p>Training, Ligaspiele, Turniere, Trainingslager — das volle Fußball-Erlebnis ohne Leistungsdruck.</p>
              </div>
              <div className="step-icon">→ GO</div>
            </div>
          </div>
          <div className="req-box">
            <div className="req-title">Voraussetzungen</div>
            <ul className="req-list">
              <li>BMI 31 oder höher</li>
              <li>Mindestalter 18 Jahre</li>
              <li>Offen für alle Geschlechter</li>
              <li>Lust auf Bewegung — Vorerfahrung nicht nötig</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Donate = () => {
  const amounts = [
    { v: 10, l: 'ein Satz Trikots' },
    { v: 25, l: 'Training für 1 Team' },
    { v: 50, l: 'Spielbälle-Set' },
    { v: 100, l: 'Schiri-Einsatz' },
  ];
  const [selected, setSelected] = React.useState(25);
  const [custom, setCustom] = React.useState('');
  const [recurring, setRecurring] = React.useState(false);

  return (
    <section id="donate" className="donate-section">
      <div className="donate-bg">ÜFL</div>
      <div className="container">
        <div className="donate-inner">
          <div>
            <div className="section-label" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Kapitel 06 · Unterstützen
            </div>
            <h2 className="display donate-title">
              Spende einen<br/>
              Ball.<br/>
              Schenke ein<br/>
              Spiel.
            </h2>
            <p className="donate-body">
              Wir sind ein gemeinnütziger Verein. Jede Spende geht zu 100% in Trikots, Bälle, Platzmiete und Schiedsrichter — damit jeder mitspielen kann, unabhängig vom Geldbeutel.
            </p>
          </div>
          <div>
            <div className="donate-amounts">
              {amounts.map(a => (
                <button
                  key={a.v}
                  className={`donate-btn${selected === a.v && !custom ? ' selected' : ''}`}
                  onClick={() => { setSelected(a.v); setCustom(''); }}
                >
                  <div className="donate-btn-amount">{a.v}€</div>
                  <div className="donate-btn-label">{a.l}</div>
                </button>
              ))}
            </div>
            <input
              type="text"
              className="donate-custom"
              placeholder="Eigener Betrag €"
              value={custom}
              onChange={e => { setCustom(e.target.value.replace(/[^\d]/g, '')); setSelected(null); }}
            />
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, fontSize: 14, cursor: 'pointer' }}>
              <input type="checkbox" checked={recurring} onChange={e => setRecurring(e.target.checked)} />
              Monatlich spenden (Dauerauftrag)
            </label>
            <button className="btn donate-submit btn-arrow">
              {custom ? `${custom || '0'}€` : `${selected}€`} {recurring ? 'monatlich ' : ''}spenden
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [tab, setTab] = React.useState('player'); // or 'team'
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', city: '', bmi: '', message: '', teamname: '', role: '' });
  const [errors, setErrors] = React.useState({});

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name erforderlich';
    if (!form.email.match(/.+@.+\..+/)) errs.email = 'Gültige E-Mail eingeben';
    if (!form.city.trim()) errs.city = 'Stadt erforderlich';
    if (tab === 'player' && form.bmi && (+form.bmi < 15 || +form.bmi > 80)) errs.bmi = 'BMI realistisch bitte';
    if (tab === 'team' && !form.teamname.trim()) errs.teamname = 'Teamname erforderlich';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="contact" className="form-section">
        <div className="container">
          <div className="form-inner">
            <div className="form-body form-success">
              <div className="form-success-icon">✓</div>
              <h3 className="display">Danke, {form.name.split(' ')[0]}!</h3>
              <p style={{ color: 'var(--fg-dim)', fontSize: 16, maxWidth: 420, margin: '8px auto 0' }}>
                Wir melden uns innerhalb von 48 Stunden und verbinden dich mit einem Team in deiner Nähe.
              </p>
              <button
                className="btn btn-ghost"
                style={{ marginTop: 32 }}
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', city: '', bmi: '', message: '', teamname: '', role: '' }); }}
              >
                Noch eine Anfrage senden
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="form-section">
      <div className="container">
        <div className="form-inner">
          <div className="form-head">
            <div className="section-label" style={{ justifyContent: 'center', display: 'inline-flex' }}>
              Kapitel 07 · Anmelden
            </div>
            <h2 className="display form-title">
              Komm<br/>
              <span className="accent">vorbei.</span>{' '}
              <span className="accent-2">Jetzt.</span>
            </h2>
            <p className="form-sub">Wir freuen uns auf dich.</p>
          </div>
          <div className="form-tabs">
            <button className={`form-tab${tab === 'player' ? ' active' : ''}`} onClick={() => setTab('player')}>
              <span className="form-tab-icon">⚽</span>
              Als Spieler:in
            </button>
            <button className={`form-tab${tab === 'team' ? ' active' : ''}`} onClick={() => setTab('team')}>
              <span className="form-tab-icon">🏆</span>
              Team gründen
            </button>
          </div>
          <form className="form-body" onSubmit={submit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label>Name <span className="req">*</span></label>
                <input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Max Mustermann" />
                {errors.name && <div className="err">{errors.name}</div>}
              </div>
              <div className="form-field">
                <label>E-Mail <span className="req">*</span></label>
                <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="max@beispiel.de" />
                {errors.email && <div className="err">{errors.email}</div>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Stadt / PLZ <span className="req">*</span></label>
                <input value={form.city} onChange={e => update('city', e.target.value)} placeholder="z.B. Essen" />
                {errors.city && <div className="err">{errors.city}</div>}
              </div>
              {tab === 'player' ? (
                <div className="form-field">
                  <label>Dein BMI (optional)</label>
                  <input type="number" value={form.bmi} onChange={e => update('bmi', e.target.value)} placeholder="z.B. 34" />
                  {errors.bmi && <div className="err">{errors.bmi}</div>}
                </div>
              ) : (
                <div className="form-field">
                  <label>Wunsch-Teamname <span className="req">*</span></label>
                  <input value={form.teamname} onChange={e => update('teamname', e.target.value)} placeholder="z.B. FC Ruhrpott United" />
                  {errors.teamname && <div className="err">{errors.teamname}</div>}
                </div>
              )}
            </div>
            {tab === 'team' && (
              <div className="form-row">
                <div className="form-field full">
                  <label>Deine Rolle</label>
                  <select value={form.role} onChange={e => update('role', e.target.value)}>
                    <option value="">Bitte wählen</option>
                    <option>Initiator:in / Trainer:in</option>
                    <option>Vereinsvorstand</option>
                    <option>Spieler:in mit Gründungsinteresse</option>
                    <option>Sonstiges</option>
                  </select>
                </div>
              </div>
            )}
            <div className="form-row">
              <div className="form-field full">
                <label>Nachricht</label>
                <textarea
                  value={form.message}
                  onChange={e => update('message', e.target.value)}
                  placeholder={tab === 'player' ? 'Erzähl uns kurz was über dich — Erfahrung, Wunschposition, was auch immer.' : 'Beschreib kurz dein Vorhaben — bestehender Verein, Spielerbestand, Region.'}
                />
              </div>
            </div>
            <button className="btn btn-primary form-submit btn-arrow" type="submit">
              Abschicken
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { About, Values, Mitmachen, Donate, ContactForm });
