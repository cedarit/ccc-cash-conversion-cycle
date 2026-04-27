import { useState, useRef, useEffect } from 'react';
import { SCENARIOS, COGS, getCCC, getCCCColor } from './data/scenarios';
import Masthead from './components/Masthead';
import Hero from './components/Hero';
import ModelHero from './components/ModelHero';
import StageControls from './components/StageControls';
import NarrationBar from './components/NarrationBar';
import DiagramSvg from './components/DiagramSvg';
import StepList from './components/StepList';
import CompareSection from './components/CompareSection';
import './App.css';

const DURATION = 14000;

function getActiveStep(t) {
  if (t >= 1) return 4;
  return Math.floor(t * 5);
}

export default function App() {
  const [scenarioKey, setScenarioKey] = useState('healthy');
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);

  const tRef       = useRef(0);
  const rafRef     = useRef(null);
  const lastTsRef  = useRef(null);
  const animateRef = useRef(null);

  const scenario   = SCENARIOS[scenarioKey];
  const ccc        = getCCC(scenario);
  const cccColor   = getCCCColor(ccc);
  const activeStep = getActiveStep(t);

  animateRef.current = (ts) => {
    if (lastTsRef.current === null) lastTsRef.current = ts;
    const delta = ts - lastTsRef.current;
    lastTsRef.current = ts;
    const next = Math.min(1, tRef.current + delta / DURATION);
    tRef.current = next;
    setT(next);
    if (next < 1) {
      rafRef.current = requestAnimationFrame(animateRef.current);
    } else {
      setPlaying(false);
      rafRef.current = null;
    }
  };

  useEffect(() => {
    if (playing) {
      lastTsRef.current = null;
      rafRef.current = requestAnimationFrame(animateRef.current);
    } else {
      if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    }
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [playing]);

  const handlePlayPause = () => {
    if (t >= 1) { tRef.current = 0; setT(0); }
    setPlaying((p) => !p);
  };

  const handleSeek = (newT) => {
    tRef.current = newT; setT(newT); setPlaying(false);
  };

  const handleScenario = (key) => {
    tRef.current = 0; setT(0); setPlaying(false);
    lastTsRef.current = null; setScenarioKey(key);
  };

  const sign   = ccc > 0 ? '+' : '';
  const tiedUp = Math.round((COGS / 365) * Math.abs(ccc));
  const freed  = Math.round((COGS / 365) * 10);

  return (
    <div className="app">
      <Masthead scenario={scenario} ccc={ccc} />
      <Hero />
      <ModelHero scenario={scenario} ccc={ccc} />

      <StageControls
        scenarioKey={scenarioKey}
        t={t}
        playing={playing}
        onPlayPause={handlePlayPause}
        onSeek={handleSeek}
        onScenario={handleScenario}
        scenario={scenario}
      />

      {/* Plain-English narration that follows the animation */}
      <NarrationBar scenario={scenario} activeStep={activeStep} t={t} scenarioKey={scenarioKey} />

      <div className="main-stage">
        <div className="stage-svg-wrap">
          <DiagramSvg scenario={scenario} t={t} activeStep={activeStep} />
        </div>
        <StepList scenario={scenario} activeStep={activeStep} onSeek={handleSeek} />
      </div>

      {/* Readout grid with plain-language subtitles */}
      <div className="readout-grid">
        <div className="readout-cell">
          <div className="readout-label">
            DIO <span className="readout-plain">— Warehouse Days</span>
          </div>
          <div className="readout-val" style={{ color: 'var(--cool)' }}>{scenario.dio}</div>
          <div className="readout-unit">days stock sits unsold</div>
        </div>
        <div className="readout-cell">
          <div className="readout-label">
            DSO <span className="readout-plain">— Collect Days</span>
          </div>
          <div className="readout-val">{scenario.dso}</div>
          <div className="readout-unit">days before customers pay</div>
        </div>
        <div className="readout-cell">
          <div className="readout-label">
            DPO <span className="readout-plain">— Supplier Credit</span>
          </div>
          <div className="readout-val" style={{ color: 'var(--accent)' }}>{scenario.dpo}</div>
          <div className="readout-unit">free days before you owe</div>
        </div>
        <div className="readout-cell">
          <div className="readout-label">
            CCC <span className="readout-plain">— Total Wait</span>
          </div>
          <div className="readout-val" style={{ color: cccColor }}>{sign}{ccc}</div>
          <div className="readout-unit">
            {ccc < 0 ? 'days ahead of suppliers' : 'days cash is locked away'}
          </div>
        </div>
      </div>

      {/* Worked example in plain English */}
      <div className="worked-example">
        <div className="worked-label">💡 Real-Money Impact — at $10M Annual Revenue</div>
        <div className="worked-body">
          Every day in the cycle ties up{' '}
          <span className="worked-hl">${Math.round(COGS / 365).toLocaleString()}</span>
          {' '}in cash.{' '}
          {Math.abs(ccc)} days × ${Math.round(COGS / 365).toLocaleString()} ={' '}
          <span className="worked-hl">${tiedUp.toLocaleString()}</span>{' '}
          {ccc < 0
            ? 'the supplier is effectively lending you — interest-free!'
            : 'locked up and unavailable to grow the business.'}
          {'  ·  '}
          Cutting just 10 days would free{' '}
          <span className="worked-hl">${freed.toLocaleString()}</span> instantly.
        </div>
      </div>

      <CompareSection scenarioKey={scenarioKey} onScenario={handleScenario} />

      <footer className="footer">
        <span>CASH CONVERSION CYCLE · FINANCE EDUCATION</span>
        <span>v1.0 · 2025</span>
      </footer>
    </div>
  );
}
