export type VisualKind = "bars" | "map" | "scatter" | "court" | "calendar" | "network";

const FAINT = "rgba(255,255,255,0.14)";
const FAINTER = "rgba(255,255,255,0.06)";
const ACCENT = "#2DD4BF";

// Job market analysis: horizontal ranking bars
function Bars() {
  const rows = [
    { y: 20, w: 232 },
    { y: 48, w: 176 },
    { y: 76, w: 200 },
    { y: 104, w: 128 },
  ];
  return (
    <>
      {rows.map((r, i) => (
        <g key={i}>
          <rect x="24" y={r.y} width="272" height="8" rx="4" fill={FAINTER} />
          <rect
            x="24"
            y={r.y}
            width={r.w}
            height="8"
            rx="4"
            fill={ACCENT}
            opacity={0.75 - i * 0.14}
          />
          <circle cx="14" cy={r.y + 4} r="3" fill={FAINT} />
        </g>
      ))}
    </>
  );
}

// Transport dashboard: dotted city grid with a patronage route line
function Map() {
  const dots = [];
  for (let x = 16; x <= 304; x += 24) {
    for (let y = 16; y <= 112; y += 24) {
      dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" fill={FAINT} />);
    }
  }
  return (
    <>
      {dots}
      <polyline
        points="16,104 72,88 128,96 184,48 240,60 304,24"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [72, 88],
        [184, 48],
        [304, 24],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="4"
          fill="#0A0A0B"
          stroke={ACCENT}
          strokeWidth="1.8"
        />
      ))}
    </>
  );
}

// House price prediction: scatter plot with fitted trend line
function Scatter() {
  const pts: Array<[number, number, boolean]> = [
    [30, 100, false], [52, 92, false], [68, 104, true], [84, 78, false],
    [104, 86, true], [124, 64, false], [142, 74, false], [162, 58, true],
    [186, 66, false], [204, 44, false], [224, 52, true], [248, 34, false],
    [268, 44, false], [288, 26, true],
  ];
  return (
    <>
      <line x1="16" y1="118" x2="304" y2="118" stroke={FAINT} />
      <line x1="16" y1="118" x2="16" y2="10" stroke={FAINT} />
      {pts.map(([cx, cy, hot], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={hot ? 3.2 : 2.4}
          fill={hot ? ACCENT : "rgba(255,255,255,0.28)"}
        />
      ))}
      <line
        x1="24"
        y1="106"
        x2="296"
        y2="26"
        stroke={ACCENT}
        strokeWidth="1.5"
        strokeDasharray="5 5"
        opacity="0.8"
      />
    </>
  );
}

// Rally booking platform: badminton-style court, ball in play
function Court() {
  return (
    <>
      <rect x="40" y="16" width="240" height="96" rx="6" fill="none" stroke={FAINT} strokeWidth="1.5" />
      <line x1="160" y1="16" x2="160" y2="112" stroke={FAINT} strokeWidth="1.5" />
      <circle cx="160" cy="64" r="20" fill="none" stroke={FAINT} strokeWidth="1.5" />
      <line x1="40" y1="40" x2="100" y2="40" stroke={FAINTER} />
      <line x1="40" y1="88" x2="100" y2="88" stroke={FAINTER} />
      <line x1="100" y1="40" x2="100" y2="88" stroke={FAINTER} />
      <line x1="280" y1="40" x2="220" y2="40" stroke={FAINTER} />
      <line x1="280" y1="88" x2="220" y2="88" stroke={FAINTER} />
      <line x1="220" y1="40" x2="220" y2="88" stroke={FAINTER} />
      <circle cx="216" cy="46" r="5" fill={ACCENT} />
      <path d="M 196 60 Q 206 50 216 46" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="3 4" opacity="0.7" />
    </>
  );
}

// Study planner: month grid with scheduled study blocks
function Calendar() {
  const cells = [];
  const filled = new Set([2, 5, 9, 12, 16, 19, 24]);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 7; col++) {
      const i = row * 7 + col;
      const x = 22 + col * 40;
      const y = 14 + row * 26;
      const hot = filled.has(i);
      cells.push(
        <rect
          key={i}
          x={x}
          y={y}
          width="34"
          height="20"
          rx="4"
          fill={hot ? "rgba(45,212,191,0.22)" : FAINTER}
          stroke={hot ? "rgba(45,212,191,0.6)" : "rgba(255,255,255,0.08)"}
        />
      );
    }
  }
  return <>{cells}</>;
}

// IoT system: sensor nodes feeding a central cloud service
function Network() {
  const nodes: Array<[number, number]> = [
    [40, 28], [40, 64], [40, 100], [280, 28], [280, 64], [280, 100],
  ];
  return (
    <>
      {nodes.map(([x, y], i) => (
        <line key={`l${i}`} x1={x} y1={y} x2="160" y2="64" stroke={FAINT} strokeWidth="1.3" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={`n${i}`} cx={x} cy={y} r="6" fill="#0A0A0B" stroke={FAINT} strokeWidth="1.5" />
      ))}
      <rect x="132" y="44" width="56" height="40" rx="8" fill="#0A0A0B" />
      <rect x="132" y="44" width="56" height="40" rx="8" fill="rgba(45,212,191,0.15)" stroke={ACCENT} strokeWidth="1.6" />
      <circle cx="40" cy="64" r="3" fill={ACCENT} />
      <circle cx="280" cy="28" r="3" fill={ACCENT} />
      <line x1="40" y1="64" x2="132" y2="64" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="4 4" />
    </>
  );
}

const VISUALS: Record<VisualKind, () => JSX.Element> = {
  bars: Bars,
  map: Map,
  scatter: Scatter,
  court: Court,
  calendar: Calendar,
  network: Network,
};

// Every project card gets a bespoke mini-visualisation instead of a stock
// screenshot — drawn as inline SVG so it costs zero network requests.
export default function ProjectVisual({ kind }: { kind: VisualKind }) {
  const Visual = VISUALS[kind];
  return (
    <div className="relative mb-6 overflow-hidden rounded-xl border border-line bg-base/70">
      <svg
        viewBox="0 0 320 128"
        className="h-32 w-full transition-transform duration-500 ease-out-expo group-hover/tilt:scale-[1.06]"
        aria-hidden
      >
        <Visual />
      </svg>
    </div>
  );
}
