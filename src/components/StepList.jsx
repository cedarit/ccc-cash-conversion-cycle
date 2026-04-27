function getStepDays(s) {
  const { dio, dso, dpo } = s;
  if (dpo > dio + dso) {
    // Negative scenario: DPO ends after cash home
    return [0, 0, dio, dio + dso, dpo];
  }
  return [0, 0, dpo, dio, dio + dso];
}

export default function StepList({ scenario, activeStep, onSeek }) {
  const stepDays = getStepDays(scenario);
  const steps = scenario.caps.map(([label, sub], i) => ({
    label,
    sub,
    day: stepDays[i],
  }));

  return (
    <div className="step-list">
      {steps.map((step, i) => (
        <div
          key={i}
          className={`step-item ${i === activeStep ? 'step-active' : ''}`}
          onClick={() => onSeek(i / (steps.length - 1))}
        >
          <div className="step-day-lbl">Day {step.day}</div>
          <div className="step-title">{step.label}</div>
          <div className="step-subtitle">{step.sub}</div>
        </div>
      ))}
    </div>
  );
}
