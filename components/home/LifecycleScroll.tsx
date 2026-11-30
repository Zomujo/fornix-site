"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { EASE } from "../motion";
import { Check, cx } from "../ui";

const STEPS = [
  { t: "Specify", d: "Needs assessment, site survey and technical specifications matched to your caseload and budget.", bullets: ["Needs assessment & site survey", "Technical specifications", "Matched to caseload & budget"], href: "/services/medical-equipment", c: "bg-gold", fg: "text-ink" },
  { t: "Procure", d: "Sourcing from vetted manufacturers, import, clearing and regulatory paperwork handled end to end.", bullets: ["Supplier vetting", "Import, permits & clearing", "Regulatory paperwork"], href: "/services/supply-chain", c: "bg-coral", fg: "text-white" },
  { t: "Install", d: "Site preparation, installation, calibration and acceptance testing by trained engineers.", bullets: ["Site & power readiness", "Installation & calibration", "Acceptance testing & handover"], href: "/services/infrastructure", c: "bg-sky", fg: "text-ink" },
  { t: "Train", d: "Hands-on user and first-line maintenance training for clinicians and in-house technicians.", bullets: ["Clinical user training", "First-line technician training", "Handover to your team"], href: "/services/consulting-training", c: "bg-mint", fg: "text-ink" },
  { t: "Maintain", d: "Planned preventive maintenance, calibration, repairs and spare parts under one service contract.", bullets: ["Planned preventive maintenance", "Calibration & safety tests", "Breakdown repair & spare parts"], href: "/services/clinical-engineering", c: "bg-green", fg: "text-white" },
  { t: "Upgrade", d: "Asset tracking, end-of-life planning, trade-in and replacement before failure hits patients.", bullets: ["Asset tracking", "End-of-life planning", "Trade-in & decommissioning"], href: "/services/clinical-engineering", c: "bg-ink", fg: "text-white" },
];

/**
 * Desktop: a pinned panel that steps through the six stages as you scroll.
 * Each stage gets ~70vh of scroll; a progress ring tracks the journey.
 */
export function LifecycleScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(STEPS.length - 1, Math.floor(v * STEPS.length))));
  const s = STEPS[i];

  return (
    <div ref={ref} className="relative" style={{ height: `${STEPS.length * 70 + 30}vh` }}>
      <div className="sticky top-[88px] flex h-[calc(100vh-110px)] min-h-[560px] items-center">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[300px_1fr]">
          {/* step rail */}
          <ol className="m-0 flex list-none flex-col gap-1 p-0">
            {STEPS.map((x, j) => (
              <li key={x.t} className="flex items-center gap-4">
                <motion.span
                  className={cx("display inline-flex size-10 shrink-0 items-center justify-center rounded-full text-[15px] font-bold", j <= i ? `${x.c} ${x.fg}` : "bg-paper-2 text-muted")}
                  animate={{ scale: j === i ? 1.12 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {j < i ? <Check className="size-4" /> : j + 1}
                </motion.span>
                <span className={cx("display text-[22px] font-semibold transition-colors duration-300", j === i ? "text-ink" : "text-[#b4b8b3]")}>{x.t}</span>
              </li>
            ))}
            <li className="mt-6 h-1 w-full overflow-hidden rounded-full bg-paper-2" aria-hidden>
              <motion.div className="h-full origin-left rounded-full bg-green" style={{ scaleX: progress }} />
            </li>
          </ol>

          {/* stage panel */}
          <div className="relative min-h-[420px] overflow-hidden rounded-[32px] bg-card p-10 shadow-[0_40px_80px_-50px_rgba(12,27,36,.45)]">
            <motion.span
              aria-hidden
              className={cx("absolute -top-24 -right-24 size-72 rounded-full opacity-90", s.c)}
              key={`blob-${i}`}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.9 }}
              transition={{ duration: 0.8, ease: EASE }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="relative flex max-w-[560px] flex-col gap-5"
              >
                <span className="display text-[120px] leading-none font-bold text-paper-2">0{i + 1}</span>
                <h3 className="display m-0 -mt-10 text-[48px] font-semibold">{s.t}</h3>
                <p className="m-0 text-[19px] leading-relaxed text-body">{s.d}</p>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {s.bullets.map((b, k) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, ease: EASE, delay: 0.15 + k * 0.08 }}
                      className="flex items-center gap-3 text-[16px]"
                    >
                      <Check className="shrink-0 text-green" />
                      {b}
                    </motion.li>
                  ))}
                </ul>
                <Link href={s.href} className="label mt-2 text-green hover:underline">
                  How we do it →
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
