"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Button, Eyebrow, Headline } from "../ui";

/**
 * "Why we exist": a monitor trace runs the width of the section.
 * Scrolling in, it draws flat (equipment down), then the heartbeat comes back (back in service).
 */

const W = 1440;
const MID = 90;

// Flat line across the whole width.
const FLAT = `M0 ${MID} H${W}`;

// Flat for the first stretch, then regular heartbeats to the end.
function beatPath() {
  let d = `M0 ${MID} H520`;
  for (let x = 520; x + 150 <= W - 40; x += 150) {
    d += ` H${x + 40} l8 -6 l8 6 H${x + 66} l6 14 l9 -70 l9 86 l7 -30 H${x + 112} q10 -14 20 0 H${x + 150}`;
  }
  return d + ` H${W}`;
}
const BEAT = beatPath();

export function Heartbeat() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  const flatDraw = useTransform(p, [0.05, 0.3], [0, 1]);
  const flatOpacity = useTransform(p, [0.38, 0.5], [1, 0]);
  const beatDraw = useTransform(p, [0.42, 0.75], [0, 1]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(18,122,94,.4),transparent_65%)]" aria-hidden />

      <div className="wrap pt-24 md:pt-32">
        <div className="flex max-w-[860px] flex-col gap-4">
          <Eyebrow dark rule={false}>
            Why we exist
          </Eyebrow>
          <Headline dark lead="Healthcare in Ghana shouldn't stop" accent="because a machine did." />
        </div>
      </div>

      {/* monitor strip */}
      <div className="relative mt-14 md:mt-16">
        <div
          className="absolute inset-0 opacity-[.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden
        />
        <div className="overflow-hidden">
          <svg
            viewBox={`0 0 ${W} 180`}
            preserveAspectRatio="xMidYMid slice"
            className="relative left-1/2 block h-[180px] w-[max(100%,1000px)] -translate-x-1/2"
            aria-hidden
          >
            <motion.path
              d={FLAT}
              fill="none"
              stroke="#EF6E4E"
              strokeWidth="3"
              style={reduce ? { opacity: 0 } : { pathLength: flatDraw, opacity: flatOpacity }}
            />
            <motion.path
              d={BEAT}
              fill="none"
              stroke="#7EDFB6"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
              style={reduce ? undefined : { pathLength: beatDraw }}
            />
          </svg>
        </div>
      </div>

      <div className="wrap grid gap-8 pt-14 pb-24 md:pb-32 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <p className="m-0 max-w-[640px] text-[18px] leading-relaxed text-[#c2d0d5]">
          Fornix was founded by clinicians who watched donated equipment gather dust and patients get referred for want of a
          spare part. We exist to close the gap between buying medical technology and actually using it — reliably, for years.
        </p>
        <div className="lg:justify-self-end">
          <Button href="/about" variant="white" arrow>
            About Fornix
          </Button>
        </div>
      </div>
    </section>
  );
}
