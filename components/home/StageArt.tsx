/**
 * Small animated illustrations for the six lifecycle stages (Specify → Upgrade).
 * Pure SVG + CSS keyframes in the Fornix palette; motion stops under prefers-reduced-motion.
 */

const C = {
  green: "#127A5E",
  mint: "#7EDFB6",
  mintTint: "#E3F4EC",
  ink: "#0C1B24",
  gold: "#F0B23B",
  coral: "#EF6E4E",
  sky: "#BEE1F4",
  line: "#DCD9D0",
  paper: "#F3F2ED",
  white: "#FFFFFF",
};

const css = `
.sa *{transform-box:fill-box}
@keyframes sa-draw{0%{stroke-dashoffset:var(--len)}55%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}
@keyframes sa-laser{0%,15%{transform:scaleX(0)}45%,85%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}
@keyframes sa-pop{0%,40%{opacity:0;transform:scale(.6)}55%,88%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1)}}
@keyframes sa-slide{0%{transform:translateX(0)}100%{transform:translateX(var(--dx))}}
@keyframes sa-fadein{0%,10%{opacity:0}20%,90%{opacity:1}100%{opacity:0}}
@keyframes sa-roll{to{transform:rotate(360deg)}}
@keyframes sa-tick{0%,20%{stroke-dashoffset:14}32%,92%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}
@keyframes sa-lift{0%,10%{transform:translate(0,26px)}45%,100%{transform:translate(0,0)}}
@keyframes sa-screen{0%,45%{fill:${C.ink}}55%,100%{fill:#12352F}}
@keyframes sa-beat{0%,50%{stroke-dashoffset:220}85%,100%{stroke-dashoffset:0}}
@keyframes sa-wave{to{transform:translateX(-40px)}}
@keyframes sa-glow{0%,100%{opacity:.25}50%{opacity:.7}}
@keyframes sa-wrench{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}
@keyframes sa-needle{0%,8%{transform:rotate(-80deg)}45%{transform:rotate(58deg)}52%,88%{transform:rotate(48deg)}100%{transform:rotate(-80deg)}}
@keyframes sa-out{0%,15%{transform:translateX(0);opacity:1}45%,100%{transform:translateX(-150px);opacity:0}}
@keyframes sa-in{0%,35%{transform:translateX(150px);opacity:0}65%,100%{transform:translateX(0);opacity:1}}
@keyframes sa-up{0%,60%{opacity:0;transform:translateY(10px)}75%,92%{opacity:1;transform:translateY(0)}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.sa *{animation:none!important}}
`;

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 360 150" className="sa h-full w-full" role="img" aria-label={label}>
      <style>{css}</style>
      {children}
    </svg>
  );
}

/* 01 Specify: a floor plan draws itself while a laser measure spans the room. */
function Specify() {
  const plan = "M60 30 H300 V120 H200 M170 120 H60 Z M180 30 V75 M180 95 V120 M180 75 H240";
  return (
    <Frame label="A floor plan being drawn and measured">
      <rect x="60" y="30" width="240" height="90" fill={C.white} />
      <path d={plan} fill="none" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" strokeDasharray="900" style={{ ["--len" as string]: 900, strokeDashoffset: 900, animation: "sa-draw 5s ease-in-out infinite" }} />
      <rect x="196" y="40" width="94" height="30" rx="4" fill={C.mintTint} style={{ animation: "sa-fadein 5s infinite" }} />
      <text x="243" y="60" textAnchor="middle" fontSize="12" fontWeight="600" fill={C.green} fontFamily="ui-sans-serif,system-ui" style={{ animation: "sa-fadein 5s infinite" }}>Theatre</text>
      <rect x="66" y="96" width="14" height="10" rx="2" fill={C.coral} />
      <line x1="80" y1="101" x2="174" y2="101" stroke={C.coral} strokeWidth="2" strokeDasharray="4 3" style={{ transformOrigin: "left", animation: "sa-laser 5s ease-out infinite" }} />
      <g style={{ animation: "sa-pop 5s infinite", transformOrigin: "center" }}>
        <rect x="100" y="76" width="52" height="18" rx="9" fill={C.ink} />
        <text x="126" y="89" textAnchor="middle" fontSize="11" fontWeight="600" fill={C.white} fontFamily="ui-sans-serif,system-ui">6.4 m</text>
      </g>
    </Frame>
  );
}

/* 02 Procure: labelled boxes ride a conveyor into a van while a checklist ticks off. */
function Procure() {
  const box = (x: number, d: string) => (
    <g style={{ ["--dx" as string]: "150px", animation: `sa-slide 3s linear infinite`, animationDelay: d }}>
      <g transform={`translate(${x} 0)`} style={{ animation: "sa-fadein 3s linear infinite", animationDelay: d }}>
        <rect x="0" y="70" width="34" height="30" rx="3" fill={C.gold} />
        <path d="M17 78 V92 M10 85 H24" stroke={C.white} strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  );
  return (
    <Frame label="Medical supplies moving along a conveyor into a delivery van">
      <rect x="16" y="20" width="70" height="66" rx="6" fill={C.white} stroke={C.line} />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <path d={`M26 ${40 + k * 16} l4 4 l7 -8`} fill="none" stroke={C.green} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="14" style={{ strokeDashoffset: 14, animation: "sa-tick 4.5s infinite", animationDelay: `${k * 0.7}s` }} />
          <rect x="42" y={36 + k * 16} width="34" height="5" rx="2.5" fill={C.line} />
        </g>
      ))}
      <rect x="96" y="100" width="170" height="12" rx="6" fill={C.ink} />
      {[110, 140, 170, 200, 230, 252].map((cx) => (
        <circle key={cx} cx={cx} cy="106" r="3.5" fill={C.line} />
      ))}
      <g clipPath="url(#procure-clip)">
        {box(96, "0s")}
        {box(96, "-1s")}
        {box(96, "-2s")}
      </g>
      <clipPath id="procure-clip">
        <rect x="96" y="60" width="182" height="44" />
      </clipPath>
      <path d="M270 56 H318 V112 H262 V64 a8 8 0 0 1 8 -8 Z" fill={C.ink} />
      <path d="M318 72 H334 l10 16 V112 H318 Z" fill={C.ink} />
      <path d="M322 77 H332 l7 11 H322 Z" fill={C.sky} />
      <rect x="262" y="92" width="56" height="6" fill={C.mint} />
      <rect x="262" y="58" width="10" height="46" fill={C.green} />
      {[282, 322].map((cx) => (
        <g key={cx} style={{ transformOrigin: "center", animation: "sa-roll 1.2s linear infinite" }}>
          <circle cx={cx} cy="116" r="9" fill={C.ink} stroke={C.paper} strokeWidth="3" />
          <path d={`M${cx - 4} 116 H${cx + 4}`} stroke={C.line} strokeWidth="2" />
        </g>
      ))}
    </Frame>
  );
}

/* 03 Install: a monitor lifts onto its wall arm, powers on and a heartbeat line starts. */
function Install() {
  return (
    <Frame label="A patient monitor being mounted and switched on">
      <rect x="250" y="20" width="14" height="110" rx="3" fill={C.line} />
      <path d="M257 60 H220 V74" stroke={C.ink} strokeWidth="8" strokeLinecap="round" fill="none" />
      <g style={{ animation: "sa-lift 4.5s ease-out infinite" }}>
        <rect x="140" y="62" width="120" height="72" rx="8" fill={C.ink} />
        <rect x="148" y="70" width="104" height="56" rx="4" style={{ animation: "sa-screen 4.5s infinite" }} fill={C.ink} />
        <path d="M152 100 H178 l6 -14 l8 26 l6 -18 l4 6 H246" fill="none" stroke={C.mint} strokeWidth="3" strokeLinejoin="round" strokeDasharray="220" style={{ strokeDashoffset: 220, animation: "sa-beat 4.5s ease-out infinite" }} />
        <circle cx="244" cy="78" r="3" fill={C.coral} style={{ animation: "sa-fadein 4.5s infinite" }} />
      </g>
      <path d="M150 134 C150 142 110 140 96 132 L70 120" stroke={C.ink} strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="40" y="112" width="34" height="18" rx="4" fill={C.white} stroke={C.line} />
      <circle cx="51" cy="121" r="2.5" fill={C.ink} />
      <circle cx="63" cy="121" r="2.5" fill={C.ink} />
    </Frame>
  );
}

/* 04 Train: a ventilator screen scrolls its waveform while a lightbulb idea pops up. */
function Train() {
  return (
    <Frame label="A ventilator screen with an idea lightbulb, for user training">
      <rect x="112" y="24" width="140" height="96" rx="10" fill={C.white} stroke={C.line} strokeWidth="2" />
      <rect x="124" y="36" width="116" height="58" rx="5" fill={C.ink} />
      <clipPath id="train-clip">
        <rect x="124" y="36" width="116" height="58" rx="5" />
      </clipPath>
      <g clipPath="url(#train-clip)">
        <path d="M120 70 q10 -22 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke={C.mint} strokeWidth="3" style={{ animation: "sa-wave 1.6s linear infinite" }} />
      </g>
      {[140, 162, 184].map((cx, k) => (
        <circle key={cx} cx={cx} cy="107" r="5" fill={k === 0 ? C.green : C.line} />
      ))}
      <rect x="214" y="102" width="26" height="10" rx="5" fill={C.coral} />
      <rect x="176" y="120" width="12" height="20" fill={C.line} />
      <rect x="150" y="138" width="64" height="6" rx="3" fill={C.ink} />
      <g style={{ animation: "sa-pop 4s infinite", transformOrigin: "bottom left" }}>
        <path d="M268 28 h62 a10 10 0 0 1 10 10 v30 a10 10 0 0 1 -10 10 h-46 l-12 12 v-12 h-4 a10 10 0 0 1 -10 -10 v-30 a10 10 0 0 1 10 -10 z" fill={C.white} stroke={C.line} strokeWidth="2" />
        <circle cx="299" cy="50" r="16" fill={C.gold} style={{ animation: "sa-glow 1.4s ease-in-out infinite" }} />
        <path d="M299 40 a9 9 0 0 1 5 16 v4 h-10 v-4 a9 9 0 0 1 5 -16 z" fill={C.gold} stroke={C.ink} strokeWidth="2" />
        <path d="M295 64 h8" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

/* 05 Maintain: a wrench works on an infusion pump while a calibration needle swings into the green. */
function Maintain() {
  const arc = (a0: number, a1: number) => {
    const r = 46, cx = 260, cy = 104;
    const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  return (
    <Frame label="An infusion pump being serviced while a calibration gauge reads in range">
      <rect x="44" y="34" width="110" height="86" rx="10" fill={C.white} stroke={C.line} strokeWidth="2" />
      <rect x="56" y="46" width="60" height="30" rx="4" fill={C.ink} />
      <text x="86" y="66" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.mint} fontFamily="ui-monospace,monospace">120</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={58 + c * 18} y={84 + r * 10} width="12" height="6" rx="2" fill={C.line} />),
      )}
      <circle cx="140" cy="54" r="4" fill={C.ink} />
      <g style={{ transformOrigin: "0% 92%", animation: "sa-wrench 1.1s ease-in-out infinite" }}>
        <path d="M140 54 L176 20" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
        <path d="M172 12 a9 9 0 1 0 12 12 l-6 -2 l-4 -4 z" fill={C.ink} />
      </g>
      <path d={arc(180, 240)} stroke={C.coral} strokeWidth="10" fill="none" />
      <path d={arc(240, 290)} stroke={C.gold} strokeWidth="10" fill="none" />
      <path d={arc(290, 360)} stroke={C.green} strokeWidth="10" fill="none" />
      <g style={{ transformOrigin: "50% 100%", animation: "sa-needle 4s ease-in-out infinite" }}>
        <rect x="258" y="66" width="4" height="38" rx="2" fill={C.ink} />
      </g>
      <circle cx="260" cy="104" r="7" fill={C.ink} />
      <text x="260" y="130" textAnchor="middle" fontSize="11" fontWeight="600" fill={C.green} fontFamily="ui-sans-serif,system-ui" style={{ animation: "sa-up 4s infinite" }}>In range</text>
    </Frame>
  );
}

/* 06 Upgrade: the old grey monitor slides out, a new one slides in, an up-arrow appears. */
function Upgrade() {
  const monitor = (screen: string, body: string, trace: string) => (
    <g>
      <rect x="120" y="30" width="120" height="78" rx="8" fill={body} />
      <rect x="128" y="38" width="104" height="58" rx="4" fill={screen} />
      <path d="M134 70 H160 l6 -12 l8 22 l6 -14 l4 4 H226" fill="none" stroke={trace} strokeWidth="3" strokeLinejoin="round" />
      <rect x="172" y="108" width="16" height="16" fill={body} />
      <rect x="150" y="122" width="60" height="6" rx="3" fill={body} />
    </g>
  );
  return (
    <Frame label="An old monitor replaced by a new one">
      <g style={{ animation: "sa-out 4.5s ease-in-out infinite" }}>{monitor("#9AA3A6", "#B9BEC0", "#D7DBDC")}</g>
      <g style={{ animation: "sa-in 4.5s ease-in-out infinite" }}>{monitor(C.ink, C.ink, C.mint)}</g>
      <g style={{ animation: "sa-up 4.5s infinite" }}>
        <circle cx="282" cy="46" r="18" fill={C.gold} />
        <path d="M282 56 V38 M274 45 l8 -8 l8 8" stroke={C.ink} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}

export const STAGE_ART = [Specify, Procure, Install, Train, Maintain, Upgrade];
