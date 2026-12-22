/* Small animated scenes for service and discipline cards. Same line-art language as IndustryArt (ia-* classes);
   motion (sv-* classes) runs while the card is in view. */

const Consulting = () => (
  <g>
    <rect className="ia-g sv-draw" pathLength={1} x="8" y="10" width="184" height="92" />
    {[[22, 62], [80, 26], [138, 62]].map(([x, y], k) => (
      <rect key={k} className="ia-f ia-s sv-pop" style={{ ["--k" as string]: k }} x={x} y={y} width="40" height="26" />
    ))}
    <path className="ia-s sv-draw" pathLength={1} style={{ ["--k" as string]: 3 }} d="M62 75 H 80 V 52 M120 39 H 158 V 62" />
    <g transform="translate(166 18)"><g className="sv-pulse">
      <path className="ia-a" d="M0 0 l 10 4 v 7 c 0 6 -4 10 -10 13 c -6 -3 -10 -7 -10 -13 v -7 z" />
    </g></g>
  </g>
);

/* chip layout: IO pad ring, standard-cell rows placed in sequence, a hard macro, then routing */
const CustomIp = () => {
  const pads: React.ReactElement[] = [];
  for (let i = 0; i < 9; i++) {
    const x = 44 + i * 14;
    pads.push(<rect key={`t${i}`} className="ia-g-f" x={x} y="11" width="8" height="5" />, <rect key={`b${i}`} className="ia-g-f" x={x} y="94" width="8" height="5" />);
  }
  for (let i = 0; i < 5; i++) {
    const y = 26 + i * 14;
    pads.push(<rect key={`l${i}`} className="ia-g-f" x="33" y={y} width="5" height="8" />, <rect key={`r${i}`} className="ia-g-f" x="162" y={y} width="5" height="8" />);
  }
  const cells: React.ReactElement[] = [];
  const widths = [7, 11, 5, 9, 7, 13, 5, 9, 7];
  for (let r = 0; r < 5; r++) {
    let x = 46;
    for (let c = 0; x < 112; c++) {
      const w = widths[(r * 3 + c) % widths.length];
      cells.push(<rect key={`${r}-${c}`} className="ia-a sv-pop" style={{ ["--k" as string]: r * 1.4 + c * 0.25 }} x={x} y={24 + r * 13} width={w} height="8" />);
      x += w + 2;
    }
  }
  return (
    <g>
      <rect className="ia-f ia-s" x="28" y="6" width="144" height="98" />
      {pads}
      <rect className="ia-chip sv-pop" style={{ ["--k" as string]: 1 }} x="120" y="24" width="38" height="34" />
      {[0, 1, 2].map((k) => <path key={k} className="ia-g" d={`M124 ${32 + k * 8} h 30`} />)}
      {cells}
      <path className="ia-a-s sv-draw" pathLength={1} style={{ ["--k" as string]: 9 }} d="M60 28 V 76 H 120 M96 41 H 120 V 52 M84 54 V 88 H 140 V 58" />
    </g>
  );
};

const Rtl = () => (
  <g>
    <defs><clipPath id="sv-clip-rtl"><rect x="44" y="14" width="148" height="84" /></clipPath></defs>
    <path className="ia-s" d="M22 40 l -12 14 l 12 14 M32 70 l 6 -32" />
    <g clipPath="url(#sv-clip-rtl)">
      <g className="sv-scroll">
        <path className="ia-s" d="M44 44 h12 v-14 h14 v14 h14 v-14 h14 v14 h14 v-14 h14 v14 h14 v-14 h14 v14 h14 v-14 h14 v14 h14 v-14 h14 v14 h14 v-14 h14 v14 h14 v-14 h14 v14" />
        <path className="ia-a-s" d="M44 80 h14 l6 -12 h30 l6 12 h14 l6 -12 h30 l6 12 h14 l6 -12 h30 l6 12 h14 l6 -12 h30 l6 12 h14 l6 -12 h30 l6 12" />
      </g>
    </g>
    <g transform="translate(180 94)"><g className="sv-pop" style={{ ["--k" as string]: 4 }}>
      <circle className="ia-a" r="9" /><path className="sv-tick" d="M-4 0l3 3 5-6" />
    </g></g>
  </g>
);

const Integration = () => (
  <g>
    <rect className="ia-f ia-s" x="20" y="54" width="160" height="46" />
    {[30, 82, 134].map((x) => <rect key={x} className="ia-g" x={x} y="64" width="36" height="26" />)}
    {[30, 82, 134].map((x, k) => (
      <g key={`b${x}`} className="sv-drop" style={{ ["--k" as string]: k }}>
        <rect className={k === 1 ? "ia-chip" : "ia-a"} x={x} y="64" width="36" height="26" />
      </g>
    ))}
    <path className="ia-s sv-draw" pathLength={1} style={{ ["--k" as string]: 4 }} d="M66 77 H 82 M118 77 H 134" />
    <path className="ia-g" d="M20 30 h 160" />
  </g>
);

const Migration = () => (
  <g>
    <g className="sv-fadeout">
      <rect className="ia-f ia-s" x="18" y="52" width="34" height="28" rx="3" />
      <path className="ia-s" d="M25 52 v-8 a10 10 0 0 1 20 0 v8" />
    </g>
    <path className="ia-g" d="M60 66 H 120" /><path className="sv-signal" pathLength={1} d="M60 66 H 120" />
    <path className="ia-s" d="M114 60 l 8 6 l -8 6" />
    {[0, 1, 2].map((a) => [0, 1, 2].map((b) => (
      <circle key={`${a}${b}`} className="ia-node sv-pop" style={{ ["--k" as string]: a + b }} cx={140 + a * 18} cy={42 + b * 18} r="4" />
    )))}
    <rect className="ia-a sv-pop" style={{ ["--k" as string]: 5 }} x="150" y="58" width="16" height="13" rx="2" />
  </g>
);

const Training = () => (
  <g>
    <rect className="ia-f ia-s" x="26" y="14" width="148" height="82" />
    {[22, 38, 30, 52, 44].map((h, k) => (
      <rect key={k} className="ia-a sv-grow" style={{ ["--k" as string]: k }} x={46 + k * 24} y={84 - h} width="14" height={h} />
    ))}
    <path className="ia-s" d="M40 84 h 124" />
    <path className="ia-g" d="M100 96 v 10 M80 106 h 40" />
  </g>
);

/* gate-level schematic: two inputs through an AND gate into a D flip-flop, output toggles on the clock edge */
const Design = () => (
  <g>
    <defs><clipPath id="sv-clip-clk"><rect x="12" y="92" width="176" height="14" /></clipPath></defs>
    <path className="ia-s" d="M14 34 H 50 M14 54 H 50 M78 44 H 108 M108 70 H 96 V 99 M150 44 H 182" />
    <path className="ia-f ia-s" d="M50 26 h 14 a 18 18 0 0 1 0 36 h -14 z" />
    <rect className="ia-f ia-s" x="108" y="30" width="42" height="50" />
    <path className="ia-s" d="M108 64 l 8 6 l -8 6" />
    <rect className="ia-a" x="112" y="40" width="7" height="7" /><rect className="ia-a" x="139" y="40" width="7" height="7" />
    <path className="sv-signal" pathLength={1} style={{ ["--k" as string]: 0 }} d="M14 34 H 50" />
    <path className="sv-signal" pathLength={1} style={{ ["--k" as string]: 0 }} d="M14 54 H 50" />
    <path className="sv-signal" pathLength={1} style={{ ["--k" as string]: 2 }} d="M78 44 H 108" />
    <path className="sv-signal" pathLength={1} style={{ ["--k" as string]: 4 }} d="M150 44 H 182" />
    <circle className="ia-a sv-pulse" cx="184" cy="44" r="4" />
    <g clipPath="url(#sv-clip-clk)"><g className="sv-scroll">
      <path className="ia-a-s" d={"M12 104" + " h 7 v -8 h 7 v 8".repeat(18)} />
    </g></g>
  </g>
);

/* waveform viewer: traces revealed behind a sweeping cursor while functional coverage climbs to 100% */
const Verify = () => (
  <g>
    <rect className="ia-f ia-s" x="8" y="6" width="184" height="98" />
    {[18, 36, 54, 72].map((y) => <rect key={y} className="ia-g-f" x="14" y={y} width="22" height="6" />)}
    <path className="ia-g" d="M42 10 V 84" />
    <path className="ia-a-s sv-trace" pathLength={1} d={"M46 24" + " v -8 h 8 v 8 h 8".repeat(9)} />
    <path className="ia-s sv-trace" pathLength={1} d="M46 42 h 20 v -8 h 38 v 8 h 26 v -8 h 44 v 8 h 6" />
    <path className="ia-s sv-trace" pathLength={1} d="M46 56 h 16 l 4 4 l -4 4 h -16 M66 60 l 4 -4 h 34 l 4 4 l -4 4 h -34 z M108 60 l 4 -4 h 30 l 4 4 l -4 4 h -30 z M146 60 l 4 -4 h 32" />
    <path className="ia-s sv-trace" pathLength={1} d="M146 64 l 4 4 h 32" />
    <path className="ia-a-s sv-trace" pathLength={1} d="M46 78 h 40 v -6 h 10 v 6 h 44 v -6 h 10 v 6 h 32" />
    <g className="sv-cursor"><path className="sv-cursor-line" d="M46 10 V 84" /></g>
    <rect className="ia-g-f" x="46" y="90" width="136" height="6" />
    <rect className="ia-a sv-bar" x="46" y="90" width="136" height="6" />
    <g transform="translate(182 93)"><g className="sv-done"><circle className="ia-a" r="7" /><path className="sv-tick" d="M-3 0l2 2.5 4-5" /></g></g>
  </g>
);

/* secured chip: probes and fault injections from outside stop at the protection boundary */
const pinTicks = (x: number, y: number, w: number, h: number, n: number, len: number) => {
  let d = "";
  for (let i = 1; i <= n; i++) {
    const px = x + (w * i) / (n + 1), py = y + (h * i) / (n + 1);
    d += `M${px} ${y} v${-len} M${px} ${y + h} v${len} M${x} ${py} h${-len} M${x + w} ${py} h${len} `;
  }
  return d;
};
const Security = () => (
  <g>
    <rect className="sv-shield" x="52" y="10" width="96" height="92" rx="10" />
    <path className="ia-s" d={pinTicks(72, 26, 56, 60, 6, 6)} />
    <rect className="ia-chip" x="72" y="26" width="56" height="60" />
    <g transform="translate(100 58)">
      <path className="sv-chip-line sv-shackle" d="M-8 -6 v-7 a8 8 0 0 1 16 0 v7" />
      <rect className="sv-chip-fill" x="-12" y="-6" width="24" height="18" rx="2" />
      <circle className="ia-a" cx="0" cy="2" r="2.6" />
    </g>
    {[[10, 30, 50, 30], [10, 82, 50, 82], [190, 44, 150, 44], [190, 74, 150, 74]].map(([x1, y1, x2, y2], k) => (
      <g key={k}>
        <path className="ia-g" d={`M${x1} ${y1} L ${x2} ${y2}`} />
        <path className="sv-probe" pathLength={1} style={{ ["--k" as string]: k }} d={`M${x1} ${y1} L ${x2} ${y2}`} />
        <g transform={`translate(${x2} ${y2})`}><circle className="sv-hit" style={{ ["--k" as string]: k }} r="5" /></g>
      </g>
    ))}
  </g>
);

/* systolic array: operands stream in from two edges, results ripple through the grid as a diagonal wavefront */
const Architecture = () => {
  const pe: React.ReactElement[] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    pe.push(<rect key={`${r}${c}`} className="ia-f ia-s" x={62 + c * 24} y={14 + r * 22} width="18" height="16" />);
    pe.push(<rect key={`l${r}${c}`} className="sv-stage" style={{ ["--k" as string]: r + c }} x={66 + c * 24} y={18 + r * 22} width="10" height="8" />);
  }
  return (
    <g>
      {[0, 1, 2, 3].map((r) => (
        <g key={`a${r}`}>
          <path className="ia-g" d={`M22 ${22 + r * 22} H 60`} />
          <rect className="ia-a sv-feed" style={{ ["--k" as string]: r }} x="26" y={19 + r * 22} width="6" height="6" />
        </g>
      ))}
      {[0, 1, 2, 3].map((c) => <path key={`w${c}`} className="ia-g" d={`M${71 + c * 24} 4 V 12`} />)}
      {pe}
      <path className="ia-s" d="M160 22 v 66 M160 55 h 22" />
      <path className="sv-signal" pathLength={1} style={{ ["--k" as string]: 5 }} d="M160 55 h 22" />
      <circle className="ia-a sv-pulse" cx="184" cy="55" r="4" />
    </g>
  );
};

/* development board: bitstream enters through the programming port, logic cells configure, user LEDs count in binary */
const Fpga = () => {
  const luts: React.ReactElement[] = [];
  for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) {
    luts.push(<rect key={`${a}${b}`} className="sv-lut" style={{ ["--k" as string]: (a * 5 + b * 7) % 11 }} x={78 + a * 7.6} y={32 + b * 7.6} width="5.2" height="5.2" />);
  }
  return (
    <g>
      <rect className="ia-f ia-s" x="12" y="8" width="176" height="94" rx="4" />
      {[[19, 15], [181, 15], [19, 95], [181, 95]].map(([x, y]) => <circle key={`${x}${y}`} className="ia-g" cx={x} cy={y} r="3" />)}
      <rect className="ia-s ia-f" x="6" y="44" width="20" height="20" />
      <rect className="ia-g-f" x="9" y="49" width="10" height="10" />
      <path className="ia-s" d="M26 54 H 70" />
      <path className="sv-signal" pathLength={1} d="M26 54 H 70" />
      <path className="ia-s" d={pinTicks(72, 26, 56, 56, 7, 4)} />
      <rect className="ia-chip" x="72" y="26" width="56" height="56" />
      {luts}
      <rect className="ia-chip" x="146" y="22" width="16" height="10" />
      <path className="ia-s" d="M146 27 H 128" />
      <path className="ia-g" d="M128 74 H 146 V 88" />
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} className="sv-led" style={{ ["--p" as string]: `${800 * 2 ** (3 - k)}ms` }} x={146 + k * 9} y="86" width="6" height="6" rx="1" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <rect key={k} className="ia-g-f" x={30 + k * 9} y="92" width="5" height="5" />)}
    </g>
  );
};

/* boot flow: code streams from the SPI flash into a console that logs each stage and fills the progress bar */
const Firmware = () => (
  <g>
    {[0, 1, 2, 3].map((k) => (
      <g key={k}><rect className="ia-g-f" x="10" y={44 + k * 6} width="4" height="3" /><rect className="ia-g-f" x="40" y={44 + k * 6} width="4" height="3" /></g>
    ))}
    <rect className="ia-chip" x="14" y="40" width="26" height="30" />
    <circle className="sv-chip-dot" cx="19" cy="45" r="1.6" />
    <path className="ia-s" d="M44 55 H 60" />
    <path className="sv-signal" pathLength={1} d="M44 55 H 60" />
    <rect className="ia-f ia-s" x="60" y="8" width="130" height="94" />
    <path className="ia-s" d="M60 20 H 190" />
    {[0, 1, 2].map((k) => <circle key={k} className="ia-g-f" cx={68 + k * 7} cy="14" r="2" />)}
    {[[70, 30, 64], [70, 42, 82], [70, 54, 56], [70, 66, 74]].map(([x, y, w], k) => (
      <g key={k}>
        <rect className="sv-type" style={{ ["--k" as string]: k }} x={x} y={y} width={w} height="5" />
        <rect className="ia-a sv-ok" style={{ ["--k" as string]: k }} x={x + w + 6} y={y} width="14" height="5" />
      </g>
    ))}
    <rect className="ia-g-f" x="70" y="84" width="110" height="6" />
    <rect className="ia-a sv-boot" x="70" y="84" width="110" height="6" />
  </g>
);

const SCENES = {
  consulting: Consulting, custom: CustomIp, design: Rtl, integration: Integration, pqc: Migration, training: Training,
  "d-design": Design, "d-verify": Verify, "d-security": Security, "d-arch": Architecture, "d-fpga": Fpga, "d-firmware": Firmware,
} as const;

export function ServiceArt({ name }: { name: keyof typeof SCENES }) {
  const Scene = SCENES[name];
  return (
    <svg viewBox="0 0 200 110" className="ia" aria-hidden="true">
      <Scene />
    </svg>
  );
}
