/* Small animated scenes for the target-industry cards. Line art in the brand accent; motion runs while the card is in view. */

function Space() {
  return (
    <g>
      <path className="ia-f" d="M0 120 A 120 120 0 0 1 96 82 L 96 120 Z" />
      <path className="ia-s" d="M0 120 A 120 120 0 0 1 96 82" />
      <path className="ia-g" d="M10 62 C 60 8, 170 8, 196 60" />
      <g className="ia-orbit">
        <g transform="translate(128 34) rotate(-30)">
          <rect className="ia-f ia-s" x="-26" y="-6" width="18" height="12" />
          <rect className="ia-f ia-s" x="8" y="-6" width="18" height="12" />
          <path className="ia-s" d="M-17 -6v12M17 -6v12M-8 0h4M4 0h4" />
          <rect className="ia-a" x="-4" y="-7" width="8" height="14" />
        </g>
      </g>
      <g className="ia-pulse">
        <path className="ia-s" d="M112 50 q -8 10 -18 12" />
        <path className="ia-s" d="M118 56 q -12 16 -30 18" />
      </g>
    </g>
  );
}

function Defence() {
  return (
    <g>
      <path className="ia-f ia-s ia-glow" d="M100 10 l 40 16 v 30 c 0 26 -18 44 -40 54 c -22 -10 -40 -28 -40 -54 v -30 z" />
      <g className="ia-drift">
        <path className="ia-a" d="M100 30 l 6 22 l 22 14 v 6 l -22 -6 l -2 16 l 7 6 v 4 l -11 -3 l -11 3 v -4 l 7 -6 l -2 -16 l -22 6 v -6 l 22 -14 z" />
      </g>
      <path className="ia-g" d="M30 96 h 34 M136 96 h 34" />
    </g>
  );
}

function Telecom() {
  return (
    <g>
      {[0, 1, 2].map((k) => (
        <g key={k} transform={`translate(30 ${22 + k * 28})`}>
          <rect className="ia-f ia-s" x="0" y="0" width="88" height="22" />
          <path className="ia-s" d="M40 7h38M40 15h30" />
          <circle className="ia-led" style={{ ["--k" as string]: k }} cx="12" cy="11" r="3" />
          <circle className="ia-led" style={{ ["--k" as string]: k + 1.5 }} cx="24" cy="11" r="3" />
        </g>
      ))}
      <path className="ia-s" d="M150 104 l 12 -66 l 12 66 M154 82 h 16 M157 62 h 10" />
      <circle className="ia-a" cx="162" cy="36" r="4" />
      <g className="ia-pulse">
        <path className="ia-s" d="M150 26 a 16 16 0 0 1 24 0" />
        <path className="ia-s" d="M143 18 a 26 26 0 0 1 38 0" />
      </g>
      <path className="ia-g" d="M10 108 h 180" />
    </g>
  );
}

function Industrial() {
  return (
    <g>
      <rect className="ia-f ia-s" x="20" y="92" width="160" height="10" />
      <g className="ia-belt">
        {[0, 1, 2, 3].map((k) => <rect key={k} className="ia-a" x={34 + k * 44} y="80" width="16" height="12" />)}
      </g>
      <rect className="ia-f ia-s" x="58" y="62" width="28" height="10" />
      <g className="ia-arm" style={{ transformOrigin: "72px 60px" }}>
        <path className="ia-s ia-thick" d="M72 60 L 100 22" />
        <circle className="ia-a" cx="72" cy="60" r="5" />
        <g className="ia-fore" style={{ transformOrigin: "100px 22px" }}>
          <path className="ia-s ia-thick" d="M100 22 L 136 40" />
          <circle className="ia-a" cx="100" cy="22" r="4.5" />
          <path className="ia-s" d="M136 40 l 6 -6 M136 40 l 8 4" />
        </g>
      </g>
    </g>
  );
}

function Edge() {
  const nodes = [[100, 14], [168, 40], [168, 92], [100, 112], [32, 92], [32, 40]];
  return (
    <g>
      {nodes.map(([x, y], k) => (
        <g key={k}>
          <line className="ia-g" x1="100" y1="64" x2={x} y2={y} />
          <line className="ia-packet" style={{ ["--k" as string]: k }} x1="100" y1="64" x2={x} y2={y} />
          <polygon className="ia-f ia-s" points={`${x},${y - 8} ${x + 7},${y - 4} ${x + 7},${y + 4} ${x},${y + 8} ${x - 7},${y + 4} ${x - 7},${y - 4}`} />
        </g>
      ))}
      <rect className="ia-chip" x="80" y="44" width="40" height="40" />
      <path className="ia-s" d="M86 44v-6M94 44v-6M106 44v-6M114 44v-6M86 84v6M94 84v6M106 84v6M114 84v6" />
      <rect className="ia-a" x="92" y="56" width="16" height="16" />
    </g>
  );
}

function Robotics() {
  const net = [[70, 18], [100, 10], [130, 18], [85, 34], [115, 34]];
  return (
    <g>
      <g className="ia-net">
        {[[0, 3], [1, 3], [1, 4], [2, 4], [0, 1], [1, 2], [3, 4]].map(([a, b], k) => (
          <line key={k} className="ia-g" x1={net[a][0]} y1={net[a][1]} x2={net[b][0]} y2={net[b][1]} />
        ))}
        {net.map(([x, y], k) => <circle key={k} className="ia-node" style={{ ["--k" as string]: k }} cx={x} cy={y} r="4" />)}
      </g>
      <path className="ia-s" d="M100 42 v 10" />
      <rect className="ia-f ia-s" x="66" y="52" width="68" height="46" rx="4" />
      <g className="ia-eyes">
        <rect className="ia-a" x="80" y="66" width="12" height="8" />
        <rect className="ia-a" x="108" y="66" width="12" height="8" />
      </g>
      <path className="ia-s" d="M86 86 h 28 M66 70 h -10 v 12 h 10 M134 70 h 10 v 12 h -10" />
      <path className="ia-g" d="M40 110 h 120" />
    </g>
  );
}

const SCENES = {
  satellite: Space,
  shield: Defence,
  server: Telecom,
  factory: Industrial,
  chip: Edge,
  robot: Robotics,
} as const;

export function IndustryArt({ name }: { name: string }) {
  const Scene = SCENES[name as keyof typeof SCENES];
  if (!Scene) return null;
  return (
    <svg viewBox="0 0 200 120" className="ia" aria-hidden="true">
      <Scene />
    </svg>
  );
}
