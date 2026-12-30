import Link from "next/link";
import { Stagger, StaggerItem } from "../motion";

/**
 * Six pieces of equipment standing in a showroom line-up, one per category.
 * Flat SVG in the Fornix palette with small looping animations (off under reduced motion).
 */

const C = {
  green: "#127A5E",
  mint: "#7EDFB6",
  mintTint: "#E3F4EC",
  ink: "#0C1B24",
  screen: "#12352F",
  gold: "#F0B23B",
  coral: "#EF6E4E",
  sky: "#BEE1F4",
  line: "#C9C6BC",
  white: "#FFFFFF",
  skin: "#7A4A2A",
};

const css = `
.eq *{transform-box:fill-box}
@keyframes eq-beam{0%,100%{opacity:.12}50%{opacity:.55}}
@keyframes eq-wave{to{transform:translateX(-32px)}}
@keyframes eq-breathe{0%,100%{transform:scaleY(.55)}50%{transform:scaleY(1)}}
@keyframes eq-beat{0%{stroke-dashoffset:180}70%,100%{stroke-dashoffset:0}}
@keyframes eq-blink{0%,60%,100%{opacity:1}70%,90%{opacity:.15}}
@keyframes eq-pipette{0%,100%{transform:translateX(0)}50%{transform:translateX(52px)}}
@keyframes eq-dip{0%,40%,60%,100%{transform:translateY(0)}50%{transform:translateY(8px)}}
@keyframes eq-glow{0%,100%{opacity:.18;transform:scale(.92)}50%{opacity:.45;transform:scale(1.05)}}
@keyframes eq-needle{0%,100%{transform:rotate(-50deg)}50%{transform:rotate(40deg)}}
@keyframes eq-steam{0%{opacity:0;transform:translateY(0) scale(.6)}30%{opacity:.7}100%{opacity:0;transform:translateY(-26px) scale(1.3)}}
@media (prefers-reduced-motion:reduce){.eq *{animation:none!important}}
`;

const anim = (a: string, origin = "center") => ({ animation: a, transformOrigin: origin });

function Svg({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 160 200" className="eq h-full w-full overflow-visible" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

const Wheels = ({ xs, y = 190 }: { xs: number[]; y?: number }) => (
  <>
    {xs.map((x) => (
      <circle key={x} cx={x} cy={y} r="6" fill={C.ink} />
    ))}
  </>
);

function Xray() {
  return (
    <Svg label="Digital X-ray system">
      <rect x="26" y="186" width="70" height="10" rx="3" fill={C.ink} />
      <rect x="38" y="26" width="12" height="160" rx="3" fill={C.ink} />
      <rect x="44" y="54" width="70" height="10" rx="3" fill={C.ink} />
      <rect x="96" y="44" width="40" height="28" rx="7" fill={C.white} stroke={C.line} strokeWidth="2" />
      <rect x="106" y="72" width="20" height="10" fill={C.ink} />
      <polygon points="108,82 124,82 138,146 94,146" fill={C.mint} style={anim("eq-beam 2.4s ease-in-out infinite")} />
      <rect x="78" y="146" width="76" height="10" rx="3" fill={C.white} stroke={C.line} strokeWidth="2" />
      <rect x="112" y="156" width="8" height="30" fill={C.line} />
      <rect x="100" y="186" width="32" height="10" rx="3" fill={C.ink} />
    </Svg>
  );
}

function Ventilator() {
  return (
    <Svg label="Ventilator">
      <rect x="40" y="178" width="80" height="6" rx="3" fill={C.ink} />
      <Wheels xs={[50, 110]} />
      <rect x="76" y="122" width="8" height="58" fill={C.line} />
      <rect x="36" y="52" width="88" height="74" rx="10" fill={C.white} stroke={C.line} strokeWidth="2" />
      <rect x="44" y="60" width="72" height="32" rx="4" fill={C.ink} />
      <clipPath id="eq-vent">
        <rect x="44" y="60" width="72" height="32" rx="4" />
      </clipPath>
      <g clipPath="url(#eq-vent)">
        <path d="M40 80 q8 -14 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke={C.mint} strokeWidth="2.5" style={anim("eq-wave 1.8s linear infinite")} />
      </g>
      <rect x="62" y="98" width="36" height="22" rx="3" fill={C.sky} style={anim("eq-breathe 3s ease-in-out infinite", "50% 100%")} />
      <path d="M62 104 H98 M62 110 H98" stroke={C.white} strokeWidth="1.5" />
      <path d="M124 74 C150 74 148 118 132 122" fill="none" stroke={C.sky} strokeWidth="6" strokeLinecap="round" />
    </Svg>
  );
}

function Monitor() {
  return (
    <Svg label="Patient monitor">
      <path d="M50 190 L80 176 L110 190" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <Wheels xs={[50, 110]} y={192} />
      <rect x="77" y="98" width="6" height="80" fill={C.line} />
      <rect x="22" y="36" width="116" height="68" rx="8" fill={C.ink} />
      <rect x="29" y="43" width="102" height="54" rx="4" fill={C.screen} />
      <path d="M33 76 H58 l5 -12 l7 22 l5 -16 l4 6 H96" fill="none" stroke={C.mint} strokeWidth="2.5" strokeLinejoin="round" strokeDasharray="180" style={{ strokeDashoffset: 180, ...anim("eq-beat 2.2s ease-out infinite") }} />
      <text x="124" y="62" textAnchor="end" fontSize="14" fontWeight="700" fill={C.mint} fontFamily="ui-monospace,monospace">72</text>
      <text x="124" y="88" textAnchor="end" fontSize="10" fontWeight="700" fill={C.gold} fontFamily="ui-monospace,monospace">98%</text>
      <circle cx="36" cy="49" r="2.5" fill={C.coral} style={anim("eq-blink 1.1s infinite")} />
    </Svg>
  );
}

function Analyser() {
  const tubes = [C.coral, C.gold, C.sky, C.mint, C.coral];
  return (
    <Svg label="Laboratory analyser">
      <rect x="22" y="78" width="116" height="108" rx="8" fill={C.white} stroke={C.line} strokeWidth="2" />
      <rect x="22" y="78" width="116" height="16" rx="8" fill={C.ink} />
      <rect x="22" y="86" width="116" height="8" fill={C.ink} />
      <rect x="34" y="106" width="44" height="24" rx="3" fill={C.ink} />
      <text x="56" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.mint} fontFamily="ui-monospace,monospace">RUN</text>
      <circle cx="124" cy="112" r="4" fill={C.green} style={anim("eq-blink 1.4s infinite")} />
      <path d="M34 146 H126 M34 162 H126" stroke={C.line} strokeWidth="2" />
      {tubes.map((c, i) => (
        <g key={i}>
          <rect x={44 + i * 16} y="52" width="8" height="26" rx="4" fill={C.white} stroke={C.line} strokeWidth="1.5" />
          <rect x={44 + i * 16} y="62" width="8" height="16" rx="4" fill={c} opacity=".85" />
          <rect x={43 + i * 16} y="48" width="10" height="6" rx="2" fill={C.ink} />
        </g>
      ))}
      <g style={anim("eq-pipette 3.2s ease-in-out infinite")}>
        <rect x="30" y="26" width="34" height="8" rx="3" fill={C.ink} />
        <g style={anim("eq-dip 1.6s ease-in-out infinite")}>
          <rect x="44" y="34" width="6" height="12" fill={C.ink} />
          <rect x="46" y="46" width="2" height="4" fill={C.ink} />
        </g>
      </g>
    </Svg>
  );
}

function Incubator() {
  return (
    <Svg label="Neonatal incubator">
      <rect x="36" y="128" width="88" height="48" rx="6" fill={C.white} stroke={C.line} strokeWidth="2" />
      <path d="M48 144 H112 M48 160 H112" stroke={C.line} strokeWidth="2" />
      <rect x="44" y="176" width="72" height="6" rx="3" fill={C.ink} />
      <Wheels xs={[50, 110]} />
      <circle cx="80" cy="62" r="20" fill={C.gold} style={anim("eq-glow 3s ease-in-out infinite")} />
      <rect x="40" y="114" width="80" height="10" rx="3" fill={C.mint} />
      <path d="M30 124 V96 a26 26 0 0 1 26 -26 H104 a26 26 0 0 1 26 26 V124 Z" fill={C.sky} opacity=".28" />
      <ellipse cx="86" cy="107" rx="17" ry="8" fill={C.white} stroke={C.green} strokeWidth="2" />
      <path d="M78 102 v10 M86 101 v12 M94 102 v10" stroke={C.mint} strokeWidth="2" />
      <circle cx="65" cy="106" r="7.5" fill={C.skin} />
      <path d="M30 124 V96 a26 26 0 0 1 26 -26 H104 a26 26 0 0 1 26 26 V124 Z" fill="none" stroke={C.line} strokeWidth="2.5" />
      <path d="M40 98 a16 16 0 0 1 14 -18" fill="none" stroke={C.white} strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <circle cx="54" cy="104" r="5" fill="none" stroke={C.line} strokeWidth="2" />
      <circle cx="106" cy="104" r="5" fill="none" stroke={C.line} strokeWidth="2" />
      <rect x="66" y="58" width="28" height="8" rx="3" fill={C.ink} />
    </Svg>
  );
}

function Autoclave() {
  return (
    <Svg label="Autoclave steriliser and oxygen cylinder">
      <rect x="14" y="70" width="94" height="116" rx="8" fill={C.white} stroke={C.line} strokeWidth="2" />
      <circle cx="58" cy="132" r="30" fill={C.mintTint} stroke={C.ink} strokeWidth="4" />
      <circle cx="58" cy="132" r="18" fill="none" stroke={C.line} strokeWidth="2" />
      <rect x="86" y="128" width="16" height="8" rx="3" fill={C.ink} />
      <circle cx="92" cy="86" r="10" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <rect x="91" y="78" width="2" height="9" fill={C.coral} style={anim("eq-needle 2.6s ease-in-out infinite", "50% 100%")} />
      <rect x="28" y="62" width="14" height="8" fill={C.ink} />
      {[0, 0.8, 1.6].map((d) => (
        <circle key={d} cx="35" cy="54" r="6" fill={C.line} style={{ ...anim("eq-steam 2.4s ease-out infinite"), animationDelay: `${d}s` }} />
      ))}
      <rect x="14" y="186" width="94" height="6" rx="3" fill={C.ink} />
      <rect x="118" y="88" width="26" height="104" rx="13" fill={C.green} />
      <rect x="118" y="88" width="26" height="22" rx="11" fill={C.white} />
      <rect x="125" y="74" width="12" height="16" rx="2" fill={C.ink} />
      <rect x="121" y="70" width="20" height="5" rx="2" fill={C.ink} />
    </Svg>
  );
}

// Each id matches a category card on the medical equipment page.
const DEVICES = [
  { id: "imaging", Art: Xray, t: "Imaging & radiology", d: "Digital X-ray, ultrasound, CT, mammography, C-arms." },
  { id: "critical-care", Art: Ventilator, t: "Theatre & critical care", d: "Anaesthesia machines, ventilators, OT tables and lights." },
  { id: "monitoring", Art: Monitor, t: "Patient monitoring", d: "Multiparameter monitors, ECG, central stations." },
  { id: "laboratory", Art: Analyser, t: "Laboratory & diagnostics", d: "Haematology, chemistry, immunoassay and POC testing." },
  { id: "maternal-neonatal", Art: Incubator, t: "Maternal & neonatal", d: "Incubators, warmers, CTG, phototherapy, delivery beds." },
  { id: "infrastructure", Art: Autoclave, t: "Hospital infrastructure", d: "Sterilisation, medical gases, power backup, furniture." },
];

export function EquipmentLineup() {
  return (
    <div>
      <style>{css}</style>
      <Stagger as="ul" className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-12 p-0 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-4">
        {DEVICES.map(({ id, Art, t, d }) => (
          <StaggerItem as="li" key={t}>
            <Link href={`/services/medical-equipment#${id}`} className="group flex h-full flex-col">
              <div className="relative h-[170px] border-b-2 border-ink/80 px-2 lg:h-[190px]">
                <div className="h-full transition-transform duration-500 ease-out group-hover:-translate-y-2">
                  <Art />
                </div>
                <span
                  className="absolute bottom-0 left-1/2 h-2 w-2/3 -translate-x-1/2 translate-y-1/2 rounded-[50%] bg-ink/10 blur-[2px] transition-all duration-500 group-hover:w-1/2 group-hover:bg-ink/5"
                  aria-hidden
                />
              </div>
              <span className="mt-4 text-[15px] leading-snug font-semibold transition-colors group-hover:text-green">{t}</span>
              <span className="mt-1 text-[13px] leading-snug text-muted">{d}</span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
