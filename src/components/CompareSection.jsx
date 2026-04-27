import { SCENARIOS, getCCC, getCCCColor } from '../data/scenarios';

const MAX_BAR = 160;

const CARD_BADGE = {
  ok:   { emoji: '✅', text: 'Running Well' },
  warn: { emoji: '⚠️', text: 'Under Pressure' },
  neg:  { emoji: '🚀', text: 'Best Case' },
};

export default function CompareSection({ scenarioKey, onScenario }) {
  const entries = Object.entries(SCENARIOS);

  return (
    <section className="compare">
      <h2 className="compare-heading">Three businesses — same product, very different cashflow</h2>
      <p className="compare-sub">Click any card to load that scenario above.</p>
      <div className="compare-grid">
        {entries.map(([key, s]) => {
          const ccc = getCCC(s);
          const cccColor = getCCCColor(ccc);
          const sign = ccc > 0 ? '+' : '';
          const isActive = key === scenarioKey;
          const { emoji, text } = CARD_BADGE[s.tone];
          const activeClass = isActive ? `card-active-${s.tone}` : '';

          return (
            <div
              key={key}
              className={`compare-card ${activeClass}`}
              onClick={() => onScenario(key)}
            >
              <div className="card-lbl">{emoji} {text}</div>
              <div className="card-title">{s.label}</div>
              <div className="card-biz">{s.biz}</div>

              <div className="card-bars">
                <BarRow label="📦 DIO" value={s.dio} color="oklch(0.78 0.12 220)" max={MAX_BAR} />
                <BarRow label="📄 DSO" value={s.dso} color="rgba(237,237,237,0.55)" max={MAX_BAR} />
                <BarRow label="💳 DPO" value={s.dpo} color="oklch(0.80 0.17 75)" max={MAX_BAR} />
              </div>

              <div className="card-ccc" style={{ color: cccColor }}>
                {sign}{ccc} days
              </div>
              <div className="card-tagline">{s.plainTagline}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function BarRow({ label, value, color, max }) {
  return (
    <div className="card-bar-row">
      <span className="card-bar-lbl">{label}</span>
      <div className="card-bar-track">
        <div
          className="card-bar-fill"
          style={{ width: `${(value / max) * 100}%`, background: color }}
        />
      </div>
      <span className="card-bar-val">{value}</span>
    </div>
  );
}
