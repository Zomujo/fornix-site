/**
 * Geometric tile mosaic in the spirit of the proposal cover:
 * quarter circles, discs and blocks in the Fornix accent colours.
 */
const C = {
  ink: "#0c1b24",
  green: "#127a5e",
  mint: "#7edfb6",
  coral: "#ef6e4e",
  gold: "#f0b23b",
  sky: "#bee1f4",
  paper: "#f3f2ed",
};

type Tile =
  | { k: "block"; c: string }
  | { k: "disc"; bg: string; c: string; r?: number }
  | { k: "quarter"; bg: string; c: string; corner: "tl" | "tr" | "bl" | "br" }
  | { k: "half"; bg: string; c: string; side: "t" | "b" | "l" | "r" }
  | { k: "empty" };

function TileShape({ t, x, y, s }: { t: Tile; x: number; y: number; s: number }) {
  if (t.k === "empty") return null;
  if (t.k === "block") return <rect x={x} y={y} width={s} height={s} fill={t.c} />;
  if (t.k === "disc")
    return (
      <g>
        <rect x={x} y={y} width={s} height={s} fill={t.bg} />
        <circle cx={x + s / 2} cy={y + s / 2} r={(t.r ?? 0.4) * s} fill={t.c} />
      </g>
    );
  if (t.k === "quarter") {
    const cxp = t.corner.includes("l") ? x : x + s;
    const cyp = t.corner.includes("t") ? y : y + s;
    return (
      <g>
        <rect x={x} y={y} width={s} height={s} fill={t.bg} />
        <clipPath id={`q${x}-${y}`}>
          <rect x={x} y={y} width={s} height={s} />
        </clipPath>
        <circle cx={cxp} cy={cyp} r={s} fill={t.c} clipPath={`url(#q${x}-${y})`} />
      </g>
    );
  }
  // half: semicircle bulging away from `side`
  const h = t;
  const map = {
    t: { cx: x + s / 2, cy: y },
    b: { cx: x + s / 2, cy: y + s },
    l: { cx: x, cy: y + s / 2 },
    r: { cx: x + s, cy: y + s / 2 },
  }[h.side];
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} fill={h.bg} />
      <clipPath id={`h${x}-${y}`}>
        <rect x={x} y={y} width={s} height={s} />
      </clipPath>
      <circle cx={map.cx} cy={map.cy} r={s / 2} fill={h.c} clipPath={`url(#h${x}-${y})`} />
    </g>
  );
}

const PATTERNS: Record<string, Tile[][]> = {
  cover: [
    [
      { k: "quarter", bg: C.mint, c: C.green, corner: "br" },
      { k: "disc", bg: C.paper, c: C.gold, r: 0.42 },
      { k: "block", c: C.ink },
    ],
    [
      { k: "half", bg: C.paper, c: C.coral, side: "t" },
      { k: "quarter", bg: C.ink, c: C.paper, corner: "tl" },
      { k: "disc", bg: C.gold, c: C.green, r: 0.26 },
    ],
    [
      { k: "empty" },
      { k: "quarter", bg: C.green, c: C.mint, corner: "tr" },
      { k: "quarter", bg: C.paper, c: C.coral, corner: "bl" },
    ],
  ],
  band: [
    [
      { k: "disc", bg: C.green, c: C.mint, r: 0.38 },
      { k: "quarter", bg: C.ink, c: C.gold, corner: "bl" },
      { k: "half", bg: C.sky, c: C.ink, side: "b" },
      { k: "block", c: C.coral },
      { k: "quarter", bg: C.mint, c: C.green, corner: "tr" },
    ],
  ],
  corner: [
    [
      { k: "quarter", bg: "transparent", c: C.gold, corner: "br" },
      { k: "disc", bg: C.green, c: C.mint, r: 0.3 },
    ],
    [
      { k: "half", bg: C.coral, c: C.paper, side: "l" },
      { k: "quarter", bg: C.sky, c: C.ink, corner: "tl" },
    ],
  ],
};

export function GeoMosaic({
  pattern = "cover",
  className,
}: {
  pattern?: keyof typeof PATTERNS;
  className?: string;
}) {
  const rows = PATTERNS[pattern];
  const s = 100;
  const w = rows[0].length * s;
  const h = rows.length * s;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden preserveAspectRatio="xMidYMid meet">
      {rows.map((row, ry) =>
        row.map((t, rx) => <TileShape key={`${pattern}-${rx}-${ry}`} t={t} x={rx * s} y={ry * s} s={s} />),
      )}
    </svg>
  );
}
