import { SCENARIOS } from '../data/scenarios';

const PILL_LABELS = { healthy: 'HEALTHY', strained: 'STRAINED', negative: 'NEGATIVE' };
const PILL_TONES  = { healthy: 'ok',      strained: 'warn',     negative: 'neg'      };

export default function StageControls({ scenarioKey, t, playing, onPlayPause, onSeek, onScenario, scenario }) {
  const maxDay = scenario.dio + scenario.dso;
  const currentDay = Math.round(t * maxDay);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onSeek(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
  };

  return (
    <div className="stage-controls">
      <button className="play-btn" onClick={onPlayPause} aria-label={playing ? 'Pause' : 'Play'}>
        {playing ? (
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <rect x="2" y="1.5" width="3.5" height="10" rx="1" fill="currentColor" />
            <rect x="7.5" y="1.5" width="3.5" height="10" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M2.5 2 L11 6.5 L2.5 11 Z" fill="currentColor" />
          </svg>
        )}
      </button>

      <div className="scrubber-wrap" onClick={handleClick}>
        <div className="scrubber-fill" style={{ width: `${t * 100}%` }} />
        <div className="scrubber-head" style={{ left: `${t * 100}%` }} />
      </div>

      <span className="timecode">DAY {currentDay}</span>

      <div className="scenario-pills">
        {Object.keys(SCENARIOS).map((key) => {
          const tone = PILL_TONES[key];
          const active = key === scenarioKey;
          return (
            <button
              key={key}
              className={`pill ${active ? `pill-${tone}` : ''}`}
              onClick={() => onScenario(key)}
            >
              {PILL_LABELS[key]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
