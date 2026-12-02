"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
  type Variants,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { EASE, FadeIn } from "../motion";
import { Button, Eyebrow, Headline, cx } from "../ui";
import { allServiceLinks, pillars, type PillarKey } from "@/lib/services";

/**
 * Ceiling-hung hospital direction signs, one stack per service group.
 * Blades flip down into place on scroll; the signs sway a touch with scroll speed.
 */

// Directions as they'd appear on real corridor signs, in service order.
const DIRS = ["left", "up", "right", "right", "upright", "left", "up", "up", "right", "left", "upright"] as const;
const ARROW = { left: ArrowLeft, right: ArrowRight, up: ArrowUp, upright: ArrowUpRight };
const NUDGE = {
  left: "group-hover:-translate-x-1",
  right: "group-hover:translate-x-1",
  up: "group-hover:-translate-y-1",
  upright: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
};
const STRIP: Record<string, string> = { mint: "bg-mint", gold: "bg-gold", coral: "bg-coral", sky: "bg-sky" };

const stack: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const blade: Variants = {
  hidden: { rotateX: -92, opacity: 0 },
  show: { rotateX: 0, opacity: 1, transition: { duration: 0.75, ease: EASE } },
};

function SignStack({ k, sway }: { k: PillarKey; sway: MotionValue<number> }) {
  const items = allServiceLinks.filter((s) => s.pillar === k);
  const reduce = useReducedMotion();
  // Hover push: a damped pendulum swing away from the side the pointer came in from.
  const push = useMotionValue(0);
  const rotate = useTransform(() => sway.get() + push.get());
  function swing(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dir = e.clientX < r.left + r.width / 2 ? 1 : -1;
    const a = 6 * dir;
    animate(push, [push.get(), a, -a * 0.7, a * 0.45, -a * 0.25, a * 0.1, 0], { duration: 2.6, ease: "easeInOut" });
  }
  return (
    <motion.div onMouseEnter={swing} style={{ rotate, transformOrigin: "50% 0%" }} className="relative pt-12">
      {/* ceiling cables */}
      <span className="absolute top-0 left-[18%] h-12 w-px bg-ink/40" aria-hidden />
      <span className="absolute top-0 right-[18%] h-12 w-px bg-ink/40" aria-hidden />
      <motion.ul
        variants={stack}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        className="m-0 flex list-none flex-col gap-[3px] overflow-hidden rounded-[10px] bg-ink p-[3px] shadow-[0_30px_50px_-30px_rgba(12,27,36,.6)] [perspective:900px]"
      >
        <motion.li variants={blade} style={{ transformOrigin: "50% 0%" }} className="flex items-center gap-3 rounded-t-[8px] bg-ink px-5 py-3.5">
          <span className={cx("h-5 w-1.5 rounded-sm", STRIP[pillars[k].accent])} aria-hidden />
          <span className="label text-white/80">{pillars[k].name}</span>
        </motion.li>
        {items.map((s, i) => {
          const dir = DIRS[allServiceLinks.indexOf(s) % DIRS.length];
          const Arrow = ARROW[dir];
          const left = dir === "left";
          return (
            <motion.li key={s.slug} variants={blade} style={{ transformOrigin: "50% 0%" }}>
              <Link
                href={s.href}
                className={cx(
                  "group flex min-h-[60px] items-center gap-4 bg-green-dark px-5 py-3 text-white transition-colors hover:bg-green",
                  i === items.length - 1 && "rounded-b-[8px]",
                )}
              >
                <Arrow
                  size={22}
                  strokeWidth={2.5}
                  className={cx("shrink-0 transition-transform duration-300", NUDGE[dir], left ? "order-first" : "order-last")}
                  aria-hidden
                />
                <span className="flex-1 text-[16px] leading-snug font-semibold tracking-[0.005em]">{s.name}</span>
                <span className="font-mono text-[11px] tracking-[0.12em] text-mint/80">{s.code}</span>
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
    </motion.div>
  );
}

export function Wayfinding() {
  const { scrollY } = useScroll();
  const v = useVelocity(scrollY);
  const sway = useSpring(useTransform(v, [-2500, 0, 2500], [3, 0, -3], { clamp: true }), { stiffness: 60, damping: 8 });
  return (
    <section className="relative border-y border-line bg-paper-2 pb-20">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pt-20 pb-12 md:pt-28">
        <div className="flex flex-col gap-4">
          <Eyebrow rule={false}>What we do</Eyebrow>
          <Headline lead="Ten capabilities." accent="One healthcare group." />
        </div>
        <FadeIn>
          <Button href="/services" variant="outline" arrow>
            All services
          </Button>
        </FadeIn>
      </div>
      {/* ceiling rail */}
      <div className="h-3 bg-[#d3d0c6] shadow-[inset_0_-1px_0_rgba(12,27,36,.12)]" aria-hidden />
      <div className="wrap grid gap-10 md:grid-cols-3 md:gap-8">
        {(Object.keys(pillars) as PillarKey[]).map((k) => (
          <SignStack key={k} k={k} sway={sway} />
        ))}
      </div>
    </section>
  );
}
