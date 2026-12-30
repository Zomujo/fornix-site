"use client";

import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

// Fixed set of motion elements (creating them during render would remount every time).
const TAGS = { div: motion.div, ul: motion.ul, li: motion.li, section: motion.section, p: motion.p, ol: motion.ol };
export type Tag = keyof typeof TAGS;

/** Respect the visitor's reduced-motion setting everywhere. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ───────────────── Split text: words rise out of a mask ───────────────── */

const wordVar: Variants = {
  hidden: { y: "130%", rotate: 4 },
  show: (i: number) => ({ y: "0%", rotate: 0, transition: { duration: 0.7, ease: EASE, delay: Math.min(i, 8) * 0.04 } }),
};

export function SplitText({
  text,
  className,
  offset = 0,
  immediate = false,
}: {
  text: string;
  className?: string;
  /** Index offset so a second phrase continues the stagger of the first. */
  offset?: number;
  /** Render in place with no animation (for headings visible on first paint). */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Starts just before the line scrolls into view, so it is never caught half-masked.
  const inView = useInView(ref, { once: true, margin: "0px 0px 12% 0px" });
  if (immediate) return <span className={className}>{text}</span>;
  const words = text.split(" ");
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.22em] align-top -mb-[0.22em]">
            <motion.span
              className="inline-block will-change-transform"
              variants={wordVar}
              custom={i + offset}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}

/* ───────────────── Fade / rise on scroll, with stagger groups ───────────────── */

export function FadeIn({
  children,
  as = "div",
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  as?: Tag;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const M = TAGS[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay: delay / 1000 }}
    >
      {children}
    </M>
  );
}

const groupVar: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const itemVar: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
};

export function Stagger({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  const M = TAGS[as];
  return (
    <M className={className} variants={groupVar} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }}>
      {children}
    </M>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  const M = TAGS[as];
  return (
    <M className={className} variants={itemVar}>
      {children}
    </M>
  );
}

/* ───────────────── Image: clip-path wipe + scale + scroll parallax ───────────────── */

export function RevealImage({
  src,
  alt,
  className,
  imgClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  parallax = 8,
  from = "bottom",
  keepTop = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Percent the image drifts while scrolling past. 0 disables. */
  parallax?: number;
  from?: "bottom" | "left" | "right";
  /** For portraits: never crop the top of the photo; it only drifts downwards out of frame. */
  keepTop?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], keepTop ? [`-${parallax}%`, "0%"] : [`-${parallax}%`, `${parallax}%`]);
  const clip = { bottom: "inset(100% 0% 0% 0%)", left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)" }[from];
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className ?? ""}`}
      initial={{ clipPath: clip }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      <motion.div
        className={keepTop ? "absolute inset-x-0 top-0 h-[106%] origin-top" : "absolute inset-[-10%]"}
        style={reduce || !parallax ? undefined : { y }}
        initial={{ scale: keepTop ? 1.08 : 1.2 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE }}
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={`object-cover ${imgClassName ?? ""}`} />
      </motion.div>
    </motion.div>
  );
}

/** Background layer that drifts slower than the page. */
export function ParallaxBg({ children, amount = 12, className }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`absolute inset-0 -z-10 overflow-hidden ${className ?? ""}`}>
      <motion.div className="absolute inset-[-15%]" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}

/* ───────────────── Count up ───────────────── */

export function CountUp({ to, className, duration = 1.6 }: { to: number; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={className}>
      {v}
    </span>
  );
}

/* ───────────────── Cursor spotlight + gentle tilt ───────────────── */

export function Spotlight({
  children,
  className,
  color = "rgba(126,223,182,.22)",
  tilt = true,
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  function move(e: MouseEvent<HTMLDivElement>) {
    const r = ref.current!.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setPos({ x, y });
    if (tilt && !reduce) {
      ry.set(((x / r.width) - 0.5) * 6);
      rx.set(-((y / r.height) - 0.5) * 6);
    }
  }
  function leave() {
    setPos(null);
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`relative ${className ?? ""}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: pos ? 1 : 0,
          background: pos ? `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, ${color}, transparent 70%)` : undefined,
        }}
      />
      {children}
    </motion.div>
  );
}

/* ───────────────── Floating element (gentle bob) ───────────────── */

export function Float({ children, className, delay = 0, distance = 10 }: { children: ReactNode; className?: string; delay?: number; distance?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      whileInView={{ opacity: 1, y: [0, -distance, 0], scale: 1 }}
      viewport={{ once: true }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay, ease: EASE },
        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.6 },
      }}
    >
      {children}
    </motion.div>
  );
}

/** The short coral rule before eyebrow labels, drawn in from the left. */
export function DrawRule() {
  return (
    <motion.span
      aria-hidden
      className="h-0.5 w-7 shrink-0 origin-left bg-coral"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
    />
  );
}
