// SVG viewBox: 760 × 290
// Top section: 3 actor boxes + animated cash dot (y 0–165)
// Bottom section: timeline with phase bars + day labels (y 175–285)

const W = 760;
const TL_X0 = 60;   // timeline left margin
const TL_X1 = 700;  // timeline right margin
const TL_W  = TL_X1 - TL_X0; // 640px

// Fixed actor centre-X positions
const SUP_X = 100;
const BIZ_X = 380;
const CUS_X = 660;

// Cash dot anchors for the 5 animation steps
const ANCHORS = [
  { x: SUP_X, y: 100 },  // 0: order placed → at supplier
  { x: BIZ_X, y: 135 },  // 1: DIO begins   → in warehouse
  { x: SUP_X, y: 100 },  // 2: DPO ends     → cash to supplier
  { x: CUS_X, y:  95 },  // 3: the sale     → at customer
  { x: BIZ_X, y: 130 },  // 4: cash home    → back to business
];

const DOT_COLORS = [
  'oklch(0.80 0.17 75)',   // accent – order
  'oklch(0.78 0.12 220)',  // cool   – DIO
  'oklch(0.70 0.18 25)',   // warn   – pay
  '#ededed',               // ink    – sale
  'oklch(0.78 0.14 150)',  // good   – home
];

function ease(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function getDot(t) {
  const n = ANCHORS.length - 1;
  const seg = Math.min(Math.floor(t * n), n - 1);
  const et = ease(t * n - seg);
  const a = ANCHORS[seg];
  const b = ANCHORS[seg + 1];
  return {
    x: a.x + (b.x - a.x) * et,
    y: a.y + (b.y - a.y) * et,
    color: DOT_COLORS[seg],
  };
}

function ActorBox({ cx, label }) {
  const bw = 120, bh = 32;
  return (
    <g>
      <rect x={cx - bw / 2} y={10} width={bw} height={bh} rx={4}
        fill="#161616" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <text x={cx} y={30} textAnchor="middle"
        fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.12em"
        fill="rgba(255,255,255,0.45)" textTransform="uppercase">
        {label.toUpperCase()}
      </text>
    </g>
  );
}

function ConnectorArc({ x1, x2 }) {
  const mx = (x1 + x2) / 2;
  return (
    <path
      d={`M ${x1} 26 Q ${mx} -2 ${x2} 26`}
      fill="none"
      stroke="rgba(255,255,255,0.04)"
      strokeWidth="1"
    />
  );
}

export default function DiagramSvg({ scenario, t, activeStep }) {
  const { dio, dso, dpo } = scenario;
  const maxDay = Math.max(dio + dso, dpo);
  const scale  = TL_W / maxDay;

  // Phase bar x positions
  const xDioStart = TL_X0;
  const xDioEnd   = TL_X0 + dio * scale;
  const xDsoEnd   = TL_X0 + (dio + dso) * scale;
  const xDpoEnd   = TL_X0 + dpo * scale;

  // Day ticks
  const tickStep = maxDay <= 100 ? 10 : 20;
  const ticks = [];
  for (let d = 0; d <= maxDay; d += tickStep) ticks.push(d);

  const dot = getDot(t);

  // Highlight phase based on activeStep
  const dioPct = activeStep === 1 ? 1 : activeStep === 0 ? 0.4 : 0.3;
  const dsoPct = activeStep === 3 || activeStep === 4 ? 1 : 0.3;
  const dpoPct = activeStep === 2 ? 1 : 0.3;

  return (
    <svg viewBox={`0 0 ${W} 285`} className="stage-svg">
      {/* ── Actor Boxes ── */}
      <ActorBox cx={SUP_X} label="Supplier" />
      <ActorBox cx={BIZ_X} label="Your Business" />
      <ActorBox cx={CUS_X} label="Customer" />

      {/* ── Connector arcs ── */}
      <ConnectorArc x1={SUP_X + 60} x2={BIZ_X - 60} />
      <ConnectorArc x1={BIZ_X + 60} x2={CUS_X - 60} />

      {/* ── Vertical guidelines from actors ── */}
      <line x1={SUP_X} y1={42} x2={SUP_X} y2={165} stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3 4" />
      <line x1={BIZ_X} y1={42} x2={BIZ_X} y2={165} stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3 4" />
      <line x1={CUS_X} y1={42} x2={CUS_X} y2={165} stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3 4" />

      {/* ── Cash dot trail (faint) ── */}
      <circle cx={dot.x} cy={dot.y} r={14} fill={dot.color} opacity={0.06} />
      <circle cx={dot.x} cy={dot.y} r={9} fill={dot.color} opacity={0.12} />

      {/* ── Cash dot ── */}
      <circle cx={dot.x} cy={dot.y} r={6} fill={dot.color} />
      <text x={dot.x} y={dot.y - 14} textAnchor="middle"
        fontFamily="JetBrains Mono, monospace" fontSize="9"
        fill={dot.color} opacity="0.9">
        $
      </text>

      {/* ── Timeline separator ── */}
      <line x1={0} y1={168} x2={W} y2={168} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

      {/* ── Phase bar labels ── */}
      <text x={TL_X0 - 6} y={183} textAnchor="end"
        fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.08em"
        fill={`rgba(${activeStep === 1 ? '130,200,220' : '94,94,94'},1)`}>
        DIO
      </text>
      <text x={TL_X0 - 6} y={198} textAnchor="end"
        fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.08em"
        fill={`rgba(${activeStep === 2 ? '200,160,80' : '94,94,94'},1)`}>
        DPO
      </text>
      <text x={TL_X0 - 6} y={213} textAnchor="end"
        fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.08em"
        fill={`rgba(${activeStep >= 3 ? '150,220,160' : '94,94,94'},1)`}>
        DSO
      </text>

      {/* ── DIO bar ── */}
      <rect x={xDioStart} y={175} width={xDioEnd - xDioStart} height={10} rx={2}
        fill="oklch(0.78 0.12 220)" opacity={activeStep === 1 ? 0.85 : 0.3} />

      {/* ── DSO bar ── */}
      <rect x={xDioEnd} y={205} width={xDsoEnd - xDioEnd} height={10} rx={2}
        fill="rgba(237,237,237,0.7)" opacity={activeStep >= 3 ? 0.85 : 0.25} />

      {/* ── DPO bar ── */}
      <rect x={xDioStart} y={190} width={xDpoEnd - xDioStart} height={10} rx={2}
        fill="oklch(0.80 0.17 75)" opacity={activeStep === 2 ? 0.85 : 0.35} />

      {/* ── Axis line ── */}
      <line x1={TL_X0} y1={222} x2={TL_X1} y2={222} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

      {/* ── Day ticks ── */}
      {ticks.map((d) => {
        const x = TL_X0 + d * scale;
        return (
          <g key={d}>
            <line x1={x} y1={222} x2={x} y2={228} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x={x} y={242} textAnchor="middle"
              fontFamily="JetBrains Mono, monospace" fontSize="8"
              fill="rgba(255,255,255,0.3)">
              {d}
            </text>
          </g>
        );
      })}

      {/* ── Progress cursor on timeline ── */}
      {(() => {
        const cx = TL_X0 + t * (dio + dso) * scale;
        return cx <= TL_X1 ? (
          <line x1={cx} y1={175} x2={cx} y2={222} stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="3 3" />
        ) : null;
      })()}

      {/* ── Day axis label ── */}
      <text x={TL_X0 - 6} y={242} textAnchor="end"
        fontFamily="JetBrains Mono, monospace" fontSize="8" fill="rgba(255,255,255,0.2)">
        DAY
      </text>
    </svg>
  );
}
