"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Check, cx } from "../ui";
import { STAGE_ART } from "./StageArt";

/**
 * "How we work": six lifecycle stages wheeled across the screen on hospital trolleys,
 * a nurse pulling from the front and a doctor pushing from behind.
 *
 * Illustration clips: drop Gemini loops (white background) into /public/videos/how and set the
 * paths below. White is blended away with mix-blend-multiply, so characters sit on the page colour.
 */
const MEDIA: { nurse: string | null; doctor: string | null; stages: (string | null)[] } = {
  nurse: "/videos/how/nurse.mp4",
  doctor: "/videos/how/doctor.mp4",
  stages: [null, null, null, null, null, null], // e.g. "/videos/how/specify.mp4"
};

const STEPS = [
  { t: "Specify", d: "Needs assessment, site survey and technical specifications matched to your caseload and budget.", bullets: ["Needs assessment & site survey", "Technical specifications", "Matched to caseload & budget"], href: "/services/medical-equipment" },
  { t: "Procure", d: "Sourcing from vetted manufacturers, import, clearing and regulatory paperwork handled end to end.", bullets: ["Supplier vetting", "Import, permits & clearing", "Regulatory paperwork"], href: "/services/supply-chain" },
  { t: "Install", d: "Site preparation, installation, calibration and acceptance testing by trained engineers.", bullets: ["Site & power readiness", "Installation & calibration", "Acceptance testing & handover"], href: "/services/infrastructure" },
  { t: "Train", d: "Hands-on user and first-line maintenance training for clinicians and in-house technicians.", bullets: ["Clinical user training", "First-line technician training", "Handover to your team"], href: "/services/consulting-training" },
  { t: "Maintain", d: "Planned preventive maintenance, calibration, repairs and spare parts under one service contract.", bullets: ["Planned preventive maintenance", "Calibration & safety tests", "Breakdown repair & spare parts"], href: "/services/clinical-engineering" },
  { t: "Upgrade", d: "Asset tracking, end-of-life planning, trade-in and replacement before failure hits patients.", bullets: ["Asset tracking", "End-of-life planning", "Trade-in & decommissioning"], href: "/services/clinical-engineering" },
];

// Geometry (px)
const CARD = 420;
const FIG = 130; // placeholder figure width
const CLIP_WIDTH = { nurse: 139, doctor: 152 }; // walking clips at 260px tall
const UNIT = CARD + CLIP_WIDTH.nurse + CLIP_WIDTH.doctor;
const GAP = 90;
const PITCH = UNIT + GAP;
const START = 0; // first trolley is already in place when the section pins
const END = STEPS.length - 1;

// Scroll: vh of travel per stage, and the slice of it that moves the trolleys (short rests at each end).
const VH_PER_STAGE = 38;
const TRAVEL = [0.03, 0.95] as const;

/* ───────────────── Media slot: Gemini loop if provided, otherwise a placeholder ───────────────── */

function Loop({ src, className }: { src: string; className?: string }) {
  return <video src={src} autoPlay muted loop playsInline aria-hidden className={cx("mix-blend-multiply", className)} />;
}

/** How far ahead of the section its clips start loading. Kept short: it sits right under the hero. */
const LOAD_AHEAD = "0px 0px 100px 0px";

/** Pixels of travel per second of walk clip, so steps match the distance the trolley moves. */
const STRIDE_PX = 210;

/**
 * A walking clip scrubbed by scroll: the clinician only walks while the trolley moves,
 * and walks backwards if you scroll back up. Only trolleys near the centre are updated.
 */
function WalkingClip({
  src,
  role,
  x,
  i,
  pos,
  load,
  height = 260,
}: {
  src: string;
  role: "nurse" | "doctor";
  x: MotionValue<number>;
  i: number;
  pos: MotionValue<number>;
  /** Fetch the clip. Off until the section is close, and always off in the layout that is hidden. */
  load: boolean;
  height?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const frame = useRef(0);
  const stride = (STRIDE_PX * height) / 260;
  // Prime decoding (needed on iOS before seeking a paused video shows frames).
  useEffect(() => {
    const v = ref.current;
    if (load) v?.play().then(() => v.pause()).catch(() => {});
  }, [load]);
  useMotionValueEvent(x, "change", (v) => {
    const video = ref.current;
    if (!video || !video.duration || Math.abs(pos.get() - i) > 1.6) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const d = video.duration;
      video.currentTime = (((-v / stride) % d) + d) % d;
    });
  });
  return (
    <video
      ref={ref}
      src={load ? src : undefined}
      muted
      playsInline
      preload="auto"
      aria-hidden
      className="block"
      style={{ height, width: (CLIP_WIDTH[role] * height) / 260, clipPath: "inset(3px 3px 0 3px)" }}
    />
  );
}

/* Placeholder clinician (side view, facing left). Legs swing with the scroll distance travelled. */
function Clinician({ role, x, i, pos, load }: { role: "nurse" | "doctor"; x: MotionValue<number>; i: number; pos: MotionValue<number>; load: boolean }) {
  const swing = useTransform(x, (v) => Math.sin(v / 16) * 24);
  const swingB = useTransform(swing, (v) => -v);
  const bob = useTransform(x, (v) => Math.abs(Math.cos(v / 16)) * -3);
  const src = MEDIA[role];
  if (src) return <WalkingClip src={src} role={role} x={x} i={i} pos={pos} load={load} />;

  const nurse = role === "nurse";
  const body = nurse ? "#7EDFB6" : "#FFFFFF";
  const trim = nurse ? "#127A5E" : "#0C1B24";
  const skin = nurse ? "#7A4A2A" : "#5C3820";
  const legs = nurse ? "#127A5E" : "#0C1B24";
  // Arms reach the trolley handle: nurse (in front) reaches back to the right, doctor (behind) reaches forward to the left.
  const arm = nurse ? "M72 104 L128 132" : "M58 104 L2 132";

  return (
    <motion.svg viewBox="0 0 130 260" width={FIG} height={260} aria-hidden style={{ y: bob }}>
      <motion.g style={{ rotate: swingB, originX: "65px", originY: "172px" }}>
        <rect x="58" y="168" width="14" height="80" rx="7" fill={legs} opacity="0.75" />
        <rect x="54" y="240" width="22" height="10" rx="5" fill="#0C1B24" opacity="0.75" />
      </motion.g>
      <path d={arm} stroke={skin} strokeWidth="10" strokeLinecap="round" opacity="0.7" />
      <rect x="44" y="88" width="42" height="92" rx="18" fill={body} stroke={trim} strokeWidth="2" />
      {!nurse && <path d="M65 92 L65 140" stroke={trim} strokeWidth="2" />}
      <circle cx="65" cy="62" r="20" fill={skin} />
      {nurse ? (
        <path d="M45 56 a20 20 0 0 1 40 0 z" fill="#127A5E" />
      ) : (
        <path d="M46 54 a19 16 0 0 1 38 -2 l-2 4 a18 10 0 0 0 -34 2 z" fill="#0C1B24" />
      )}
      <path d={arm} stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <motion.g style={{ rotate: swing, originX: "65px", originY: "172px" }}>
        <rect x="58" y="168" width="14" height="80" rx="7" fill={legs} />
        <rect x="50" y="240" width="22" height="10" rx="5" fill="#0C1B24" />
      </motion.g>
    </motion.svg>
  );
}

function Wheel({ spin }: { spin: MotionValue<number> }) {
  return (
    <motion.svg viewBox="0 0 28 28" width={28} height={28} style={{ rotate: spin }} aria-hidden>
      <circle cx="14" cy="14" r="12" fill="#0C1B24" />
      <circle cx="14" cy="14" r="5" fill="#DCD9D0" />
      <path d="M14 3 V9 M14 19 V25 M3 14 H9 M19 14 H25" stroke="#DCD9D0" strokeWidth="2" />
    </motion.svg>
  );
}

/* The card standing on a trolley deck, with a handle at each end and spinning wheels. */
function Trolley({ i, active, spin }: { i: number; active: boolean; spin: MotionValue<number> }) {
  const s = STEPS[i];
  const media = MEDIA.stages[i];
  const Art = STAGE_ART[i];
  return (
    <div className="relative flex w-[420px] shrink-0 flex-col items-stretch">
      <div
        className={cx(
          "relative z-10 mx-3 flex flex-col overflow-hidden rounded-[20px] border bg-card transition-all duration-500",
          active ? "border-ink/15 shadow-[0_30px_60px_-36px_rgba(12,27,36,.55)]" : "border-line opacity-55",
        )}
      >
        <div className="relative flex h-[150px] items-center justify-center bg-paper px-4 py-2">
          {media ? <Loop src={media} className="h-full w-full object-contain" /> : <Art />}
        </div>
        <div className="flex flex-col gap-3 p-6">
          <span className="label text-green">Stage 0{i + 1}</span>
          <h3 className="display m-0 text-[28px] leading-none font-semibold">{s.t}</h3>
          <p className="m-0 text-[15px] leading-relaxed text-body">{s.d}</p>
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
            {s.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-[14px]">
                <Check className="size-4 shrink-0 text-green" />
                {b}
              </li>
            ))}
          </ul>
          <Link href={s.href} className="label mt-1 text-green hover:underline" tabIndex={active ? 0 : -1}>
            How we do it →
          </Link>
        </div>
      </div>
      {/* deck, handles, legs, wheels */}
      <div className="relative h-[96px]" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-3 rounded-full bg-ink" />
        <div className="absolute top-[-34px] -left-3 h-2.5 w-8 rounded-full bg-ink/80" />
        <div className="absolute top-[-47px] -right-3 h-2.5 w-8 rounded-full bg-ink/80" />
        <div className="absolute top-[-34px] left-2 h-[46px] w-2 rounded-full bg-ink/80" />
        <div className="absolute top-[-47px] right-2 h-[59px] w-2 rounded-full bg-ink/80" />
        <div className="absolute top-3 left-10 h-[58px] w-1.5 bg-ink/70" />
        <div className="absolute top-3 right-10 h-[58px] w-1.5 bg-ink/70" />
        <div className="absolute top-[44px] right-10 left-10 h-1.5 bg-ink/40" />
        <div className="absolute bottom-0 left-[26px]">
          <Wheel spin={spin} />
        </div>
        <div className="absolute right-[26px] bottom-0">
          <Wheel spin={spin} />
        </div>
      </div>
    </div>
  );
}

export function TrolleyProcession() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: LOAD_AHEAD });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.6 });
  const pos = useTransform(p, [...TRAVEL], [START, END], { clamp: true });
  // Spare width either side of a trolley inside the page column. Stage 01 starts flush left and
  // 06 finishes flush right, so neither end leaves half the screen empty.
  const slack = useMotionValue(0);
  useEffect(() => {
    const measure = () => slack.set(Math.max(0, (Math.min(window.innerWidth, 1240) - 80 - UNIT) / 2));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [slack]);
  const x = useTransform(() => -UNIT / 2 - pos.get() * PITCH + slack.get() * ((2 * pos.get()) / END - 1));
  const spin = useTransform(x, (v) => (v / 14) * (180 / Math.PI));
  const [active, setActive] = useState(0);
  useMotionValueEvent(pos, "change", (v) => setActive(Math.max(0, Math.min(END, Math.round(v)))));
  const rail = useTransform(pos, [START, END], [1 / STEPS.length, 1]);

  function goTo(i: number) {
    const el = ref.current;
    if (!el) return;
    const at = TRAVEL[0] + (i / END) * (TRAVEL[1] - TRAVEL[0]);
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + at * (el.offsetHeight - window.innerHeight) });
  }

  return (
    <div ref={ref} className="relative" style={{ height: `${STEPS.length * VH_PER_STAGE + 100}vh` }}>
      <div className="sticky top-[76px] flex h-[calc(100vh-76px)] min-h-[620px] flex-col justify-center overflow-hidden">
        {/* The strip carries the page colour so the clips' white multiplies away against it, card shadows included. */}
        <motion.div className="absolute top-1/2 left-1/2 flex -translate-y-[56%] items-end bg-paper" style={{ x, gap: GAP }}>
          {STEPS.map((s, i) => (
            <div key={s.t} className="relative flex shrink-0 items-end" style={{ width: UNIT }}>
              <div className="pointer-events-none absolute inset-x-[-46px] bottom-[1px] h-px bg-line" aria-hidden />
              <div className="relative z-20 mb-[2px] mix-blend-multiply">
                <Clinician role="nurse" x={x} i={i} pos={pos} load={near} />
              </div>
              <Trolley i={i} active={active === i} spin={spin} />
              <div className="relative z-20 mb-[2px] mix-blend-multiply">
                <Clinician role="doctor" x={x} i={i} pos={pos} load={near} />
              </div>
            </div>
          ))}
        </motion.div>

        {/* progress rail */}
        <div className="wrap absolute inset-x-0 bottom-8">
          <div className="relative h-0.5 bg-line" aria-hidden>
            <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-green" style={{ scaleX: rail }} />
          </div>
          <ol className="m-0 mt-3 grid list-none grid-cols-6 p-0">
            {STEPS.map((s, i) => (
              <li key={s.t}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? "step" : undefined}
                  className={cx("label -mt-3 w-full cursor-pointer py-3 text-left transition-colors hover:text-green", i === active ? "font-medium text-ink" : "text-muted")}
                >
                  0{i + 1} {s.t}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ───────────────── Phones and tablets: swipe sideways, clinicians walk with the swipe ───────────────── */

const M_FIG = 138; // clinician height on phones
const M_CARD = 224;
const M_UNIT = M_CARD + ((CLIP_WIDTH.nurse + CLIP_WIDTH.doctor) * M_FIG) / 260;
const M_GAP = 28;

function MobileCard({ i }: { i: number }) {
  const s = STEPS[i];
  const Art = STAGE_ART[i];
  return (
    <div className="relative flex shrink-0 flex-col" style={{ width: M_CARD }}>
      <div className="relative z-10 mx-1.5 flex flex-col overflow-hidden rounded-[16px] border border-ink/10 bg-card shadow-[0_20px_40px_-28px_rgba(12,27,36,.5)]">
        <div className="h-[96px] bg-paper px-2 py-1">
          <Art />
        </div>
        <div className="flex flex-col gap-1.5 p-4">
          <span className="label text-[10px] text-green">Stage 0{i + 1}</span>
          <h3 className="display m-0 text-[21px] leading-none font-semibold">{s.t}</h3>
          <p className="m-0 text-[13px] leading-snug text-body">{s.d}</p>
          <Link href={s.href} className="label mt-1 text-[10px] text-green">
            How we do it →
          </Link>
        </div>
      </div>
      {/* deck, handles (at the clinicians' hand height), legs, wheels */}
      <div className="relative h-[58px]" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-2 rounded-full bg-ink" />
        <div className="absolute top-[-13px] -left-2 h-2 w-5 rounded-full bg-ink/80" />
        <div className="absolute top-[-20px] -right-2 h-2 w-5 rounded-full bg-ink/80" />
        <div className="absolute top-[-13px] left-1 h-[21px] w-1.5 rounded-full bg-ink/80" />
        <div className="absolute top-[-20px] right-1 h-[28px] w-1.5 rounded-full bg-ink/80" />
        <div className="absolute top-2 left-6 h-[34px] w-1 bg-ink/70" />
        <div className="absolute top-2 right-6 h-[34px] w-1 bg-ink/70" />
        <div className="absolute top-[28px] right-6 left-6 h-1 bg-ink/40" />
        <span className="absolute bottom-0 left-[14px] size-[18px] rounded-full border-[5px] border-ink bg-line" />
        <span className="absolute right-[14px] bottom-0 size-[18px] rounded-full border-[5px] border-ink bg-line" />
      </div>
    </div>
  );
}

export function TrolleySwipe() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: LOAD_AHEAD });
  const { scrollX } = useScroll({ container: ref });
  const x = useTransform(scrollX, (v) => -v);
  const pos = useTransform(scrollX, (v) => v / (M_UNIT + M_GAP));
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const nudging = useRef(false);
  useMotionValueEvent(scrollX, "change", (v) => {
    setActive(Math.max(0, Math.min(END, Math.round(v / (M_UNIT + M_GAP)))));
    if (v > 40 && !nudging.current) setMoved(true);
  });

  // One gentle nudge the first time the track comes into view, to show it scrolls sideways.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        // Snapping is paused during the nudge so it doesn't jump a whole card.
        nudging.current = true;
        setTimeout(() => {
          el.style.scrollSnapType = "none";
          el.scrollBy({ left: 80, behavior: "smooth" });
        }, 400);
        setTimeout(() => el.scrollBy({ left: -80, behavior: "smooth" }), 1200);
        setTimeout(() => {
          el.style.scrollSnapType = "";
          nudging.current = false;
        }, 2000);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <div
        ref={ref}
        className="isolate -mx-5 flex snap-x snap-mandatory items-end overflow-x-auto bg-paper md:-mx-10 px-[max(20px,calc(50vw-var(--u)/2))] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ gap: M_GAP, ["--u" as string]: `${M_UNIT}px` }}
      >
        {STEPS.map((s, i) => (
          <div key={s.t} className="relative flex shrink-0 snap-center items-end" style={{ width: M_UNIT }}>
            <div className="pointer-events-none absolute inset-x-[-14px] bottom-0 h-px bg-line" aria-hidden />
            <div className="relative z-20 mix-blend-multiply">
              {MEDIA.nurse && <WalkingClip src={MEDIA.nurse} role="nurse" x={x} i={i} pos={pos} load={near} height={M_FIG} />}
            </div>
            <MobileCard i={i} />
            <div className="relative z-20 mix-blend-multiply">
              {MEDIA.doctor && <WalkingClip src={MEDIA.doctor} role="doctor" x={x} i={i} pos={pos} load={near} height={M_FIG} />}
            </div>
          </div>
        ))}
      </div>

      {/* swipe cue + progress */}
      <div className="flex items-center gap-4">
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {STEPS.map((s, i) => (
            <span key={s.t} className={cx("h-1 flex-1 rounded-full transition-colors duration-300", i <= active ? "bg-green" : "bg-line")} />
          ))}
        </div>
        <span className={cx("label flex items-center gap-2 text-[10px] whitespace-nowrap transition-colors", moved ? "text-muted" : "text-green")}>
          {moved ? `0${active + 1} / 0${STEPS.length} ${STEPS[active].t}` : "Swipe to follow the trolleys"}
          {!moved && (
            <motion.span aria-hidden animate={{ x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}>
              →
            </motion.span>
          )}
        </span>
      </div>
    </div>
  );
}
