// BMI calculator section

const BMICalc = () => {
  const [height, setHeight] = React.useState(180); // cm
  const [weight, setWeight] = React.useState(110); // kg
  const bmi = (weight / ((height / 100) ** 2));
  const bmiRounded = bmi.toFixed(1);
  const eligible = bmi >= 31;

  let status = '';
  if (bmi < 18.5) status = 'Untergewicht';
  else if (bmi < 25) status = 'Normalgewicht';
  else if (bmi < 30) status = 'Übergewicht';
  else if (bmi < 31) status = 'Knapp drunter — Grenze ist 31';
  else if (bmi < 35) status = '✓ Willkommen in der ÜFL';
  else if (bmi < 40) status = '✓ Perfekt für die ÜFL';
  else status = '✓ Absolut ÜFL-tauglich';

  return (
    <section id="bmi" className="bmi-section">
      <div className="container">
        <div className="bmi-inner">
          <div className="bmi-copy">
            <div className="section-label">Tool · BMI-Check</div>
            <h2 className="display">
              Ab BMI <span className="accent">31</span> bist du dabei.
            </h2>
            <p>
              Keine Waage-Fotos, keine Ärzt-Atteste, kein Drama. Einfach kurz ausrechnen — und wenn du passt, mit uns kicken.
            </p>
            <p style={{ marginTop: 16, fontSize: 14, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>
              BMI = Gewicht (kg) ÷ Größe (m)²
            </p>
          </div>

          <div className="bmi-calc">
            <div className="bmi-calc-head">
              <h3>Dein BMI</h3>
              <span className="mono" style={{ fontSize: 11, color: 'var(--fg-muted)', letterSpacing: '0.1em' }}>TOOL 01</span>
            </div>

            <div className="bmi-input-group">
              <div className="bmi-input-label">
                <span>Größe</span>
                <span className="bmi-input-val">{height} <span style={{ fontSize: 16, color: 'var(--fg-muted)' }}>cm</span></span>
              </div>
              <input
                type="range"
                className="bmi-slider"
                min={140} max={220} step={1}
                value={height}
                onChange={e => setHeight(+e.target.value)}
              />
            </div>

            <div className="bmi-input-group">
              <div className="bmi-input-label">
                <span>Gewicht</span>
                <span className="bmi-input-val">{weight} <span style={{ fontSize: 16, color: 'var(--fg-muted)' }}>kg</span></span>
              </div>
              <input
                type="range"
                className="bmi-slider"
                min={50} max={200} step={1}
                value={weight}
                onChange={e => setWeight(+e.target.value)}
              />
            </div>

            <div className={`bmi-result${eligible ? ' eligible' : ' not-eligible'}`}>
              <div className="bmi-result-label">Dein BMI</div>
              <div className="bmi-result-value">{bmiRounded}</div>
              <div className="bmi-result-status">{status}</div>
            </div>

            {eligible && (
              <a href="#contact" className="btn btn-lime btn-arrow bmi-cta">
                Jetzt anmelden
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { BMICalc });
