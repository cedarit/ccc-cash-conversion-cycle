const TOTAL_STEPS = 5;

// Progress within the current step (0 → 1)
function stepProgress(t, step) {
  return Math.max(0, Math.min(1, t * TOTAL_STEPS - step));
}

export default function NarrationBar({ scenario, activeStep, t, scenarioKey }) {
  const pct = stepProgress(t, activeStep);
  const [capLabel] = scenario.caps[activeStep];
  const narration  = scenario.narration[activeStep];

  // key forces React to remount (and replay the CSS animation) on every step/scenario change
  const textKey = `${scenarioKey}-${activeStep}`;

  return (
    <div className="narration-bar">

      {/* ── Step timeline dots ── */}
      <div className="narration-header">
        <div className="narration-dots">
          {scenario.caps.map((_, i) => (
            <div key={i} className="narration-dot-wrap">
              <div className={`narration-dot
                ${i < activeStep  ? 'nd-done'   : ''}
                ${i === activeStep ? 'nd-active' : ''}
                ${i > activeStep  ? 'nd-ahead'  : ''}
              `} />
              {i < TOTAL_STEPS - 1 && (
                <div className={`narration-connector ${i < activeStep ? 'nc-done' : ''}`} />
              )}
            </div>
          ))}
        </div>
        <span className="narration-counter">Step {activeStep + 1} of {TOTAL_STEPS}</span>
      </div>

      {/* ── Step title ── */}
      <div key={textKey + '-title'} className="narration-step-title">
        {capLabel}
      </div>

      {/* ── Within-step progress bar ── */}
      <div className="narration-track">
        <div className="narration-fill" style={{ width: `${pct * 100}%` }} />
      </div>

      {/* ── Narration text — re-animates on key change ── */}
      <p key={textKey} className="narration-text">
        {narration}
      </p>
    </div>
  );
}
