import { COGS, getCCCColor } from '../data/scenarios';

const MAX_DAYS = 160;
const pct = (d) => `${(Math.min(Math.abs(d), MAX_DAYS) / MAX_DAYS) * 100}%`;

export default function ModelHero({ scenario, ccc }) {
  const { dio, dso, dpo } = scenario;
  const cccColor = getCCCColor(ccc);
  const tied = Math.round((COGS / 365) * Math.abs(ccc));
  const freed = Math.round((COGS / 365) * 10);
  const sign = ccc > 0 ? '+' : '';

  const plainSummary = scenario.plainTagline;

  const execHeadline =
    ccc < 0
      ? `Your suppliers are paying for your operations. Cash arrives ${Math.abs(ccc)} days before you owe anything.`
      : ccc > 80
      ? `${ccc} days is a long time to wait. That cash could be growing your business instead.`
      : `You're waiting ${ccc} days to get your money back. Not bad — but there's room to improve.`;

  return (
    <section className="model-hero">
      <div className="model-geo">
        <p className="section-label">How Many Days is Each Part?</p>

        <div className="geo-row">
          <span className="geo-row-label" style={{ color: 'var(--cool)' }}>DIO</span>
          <div className="geo-track">
            <div className="geo-fill" style={{ width: pct(dio), background: 'var(--cool)' }} />
          </div>
          <span className="geo-val" style={{ color: 'var(--cool)' }}>{dio}d</span>
        </div>
        <div className="geo-plain-label">📦 Days stock sits in the warehouse before selling</div>

        <div className="geo-row" style={{ marginTop: 12 }}>
          <span className="geo-row-label" style={{ color: 'var(--ink-dim)' }}>DSO</span>
          <div className="geo-track">
            <div className="geo-fill" style={{ width: pct(dso), background: 'rgba(237,237,237,0.5)' }} />
          </div>
          <span className="geo-val" style={{ color: 'var(--ink-dim)' }}>{dso}d</span>
        </div>
        <div className="geo-plain-label">📄 Days before customers actually pay you</div>

        <div className="geo-row" style={{ marginTop: 12 }}>
          <span className="geo-row-label" style={{ color: 'var(--accent)' }}>DPO</span>
          <div className="geo-track">
            <div className="geo-fill" style={{ width: pct(dpo), background: 'var(--accent)' }} />
          </div>
          <span className="geo-val" style={{ color: 'var(--accent)' }}>{dpo}d</span>
        </div>
        <div className="geo-plain-label">💳 Days the supplier lets you delay payment (free credit!)</div>

        <hr className="geo-divider" />

        <div className="geo-row">
          <span className="geo-row-label" style={{ color: cccColor }}>CCC</span>
          <div className="geo-track">
            <div className="geo-fill" style={{ width: pct(ccc), background: cccColor, opacity: 0.75 }} />
          </div>
          <span className="geo-val" style={{ color: cccColor }}>{sign}{ccc}d</span>
        </div>
        <div className="geo-plain-label" style={{ color: cccColor }}>
          {ccc < 0
            ? '🎉 Negative means you get paid before you even owe the supplier'
            : '⏱️ Total days your cash is locked up'}
        </div>
      </div>

      <div className="model-exec">
        <p className="section-label">What This Means</p>
        <div className="exec-ccc-num" style={{ color: cccColor }}>
          {sign}{ccc}
        </div>
        <div className="exec-unit">
          {ccc < 0 ? 'DAYS AHEAD — YOU GET PAID FIRST' : 'DAYS YOUR CASH IS LOCKED AWAY'}
        </div>
        <p className="exec-narrative">{execHeadline}</p>
        <p className="exec-plain-summary">{plainSummary}</p>
        <div className="exec-metrics">
          <div className="exec-metric">
            <div className="exec-metric-lbl">Cash Locked Away</div>
            <div className="exec-metric-val" style={{ color: ccc < 0 ? 'var(--good)' : 'var(--accent)' }}>
              ${(tied / 1e6).toFixed(2)}M
            </div>
            <div className="exec-metric-sub">at $10M/yr revenue</div>
          </div>
          <div className="exec-metric">
            <div className="exec-metric-lbl">Freed if 10 Days Faster</div>
            <div className="exec-metric-val" style={{ color: 'var(--good)' }}>
              ${(freed / 1e6).toFixed(2)}M
            </div>
            <div className="exec-metric-sub">back in your account</div>
          </div>
        </div>
      </div>
    </section>
  );
}
