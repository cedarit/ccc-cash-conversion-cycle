import { useState, useEffect } from 'react';

function LiveClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}

export default function Masthead({ scenario, ccc }) {
  const sign = ccc > 0 ? '+' : '';
  return (
    <header className="masthead">
      <div className="masthead-left">
        <span>CCC</span>
        <span>·</span>
        <span>CASH CONVERSION CYCLE</span>
        <span>·</span>
        <span>FY 2025</span>
      </div>
      <div className="masthead-right">
        <span>{scenario.label.toUpperCase()} / {sign}{ccc}d CCC</span>
        <LiveClock />
      </div>
    </header>
  );
}
