"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EASE, SplitText } from "../motion";
import { Button, cx } from "../ui";

const needs = [
  ["Report a fault", "/support", true],
  ["Buy equipment", "/services/medical-equipment", false],
  ["Maintenance plans", "/services/clinical-engineering#plans", false],
  ["Build a facility", "/services/infrastructure", false],
  ["Find a doctor", "/products#link", false],
] as const;

// Illustrative feed of the kind of work Fornix engineers log.
const FEED = [
  ["Ultrasound · Maternity", "Calibrated & safety-tested"],
  ["Ventilator · ICU 2", "Planned maintenance complete"],
  ["Autoclave · CSSD", "Repaired on site"],
  ["Digital X-ray · Radiology", "Installed & commissioned"],
  ["Patient monitor · Ward B", "Spare part fitted"],
];

function ServiceFeed() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((x) => (x + 1) % FEED.length), 3200);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 1.3 }}
      className="w-[300px] rounded-2xl border border-white/15 bg-ink/60 p-4 text-paper shadow-2xl backdrop-blur-md"
    >
      <div className="label mb-3 flex items-center justify-between text-[10px] text-[#a9b9bf]">
        <span>Service log</span>
        <span className="flex items-center gap-1.5 text-mint">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-mint" />
          </span>
          Live
        </span>
      </div>
      <div className="relative h-[52px] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={i}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="absolute inset-0 flex items-center gap-3"
          >
            <CheckCircle2 size={26} className="shrink-0 text-mint" aria-hidden />
            <div>
              <div className="text-[14px] font-semibold">{FEED[i][0]}</div>
              <div className="text-[12px] text-[#a9b9bf]">{FEED[i][1]}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: d },
  });

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-ink text-paper">
      <motion.div className="absolute inset-0 -z-10" style={reduce ? undefined : { y: imgY, scale: imgScale }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
        >
          <Image
            src="/images/people/ward-team.jpg"
            alt="A doctor and nurse caring for a patient on a hospital ward"
            fill
            priority
            className="object-cover object-[70%_30%]"
            sizes="100vw"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-ink/75 md:bg-transparent md:bg-gradient-to-r md:from-ink md:via-ink/65 md:to-ink/10" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink/70 to-transparent" aria-hidden />

      <motion.div
        className="wrap relative flex min-h-[max(640px,calc(100dvh-110px))] flex-col justify-center gap-7 py-20"
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
      >
        <motion.span {...fade(0.1)} className="label flex items-center gap-3 text-mint">
          <motion.span
            className="h-0.5 w-7 origin-left bg-coral"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          />
          Integrated healthcare infrastructure, technology & services
        </motion.span>
        <h1 className="display m-0 max-w-[780px] text-[44px] leading-[1.02] font-semibold md:text-[80px]">
          <SplitText text="Medical equipment that arrives, works —" immediate />{" "}
          <span className="text-mint">
            <SplitText text="and keeps working." offset={6} immediate />
          </span>
        </h1>
        <motion.p {...fade(0.7)} className="m-0 max-w-[560px] text-[19px] leading-relaxed text-[#d6e1e4]">
          Fornix supplies, installs and maintains medical technology for hospitals, laboratories and health programmes
          across Ghana — and builds the digital and physical infrastructure that care runs on.
        </motion.p>
        <motion.div {...fade(0.85)} className="flex flex-wrap gap-3">
          <Button href="/contact" variant="mint" arrow>
            Request a quote
          </Button>
          <Button href="/support" variant="outline-light">
            Book a service visit
          </Button>
        </motion.div>
        <motion.div {...fade(1)} className="mt-2 flex flex-col gap-3">
          <span className="label text-[#a9b9bf]">Or go straight to</span>
          <div className="flex flex-wrap gap-2">
            {needs.map(([l, href, hot], i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE, delay: 1.05 + i * 0.06 }}
              >
                <Link
                  href={href}
                  className={cx(
                    "group inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium backdrop-blur transition-all hover:-translate-y-0.5",
                    hot ? "border-coral bg-coral text-white" : "border-white/25 bg-white/5 hover:bg-white/15",
                  )}
                >
                  {l}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute right-6 bottom-8 hidden lg:block xl:right-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))]">
        <div className="pointer-events-auto">
          <ServiceFeed />
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        aria-hidden
        className="absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border-2 border-white/40 pt-2 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <motion.span
          className="h-2 w-1 rounded-full bg-white/80"
          animate={reduce ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
