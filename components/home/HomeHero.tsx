"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE, SplitText } from "../motion";

// Slow cross-fading photo sequence. Set HERO_VIDEO to a file in /public to use a video instead.
const HERO_VIDEO: string | null = "/videos/hero.mp4";
const HERO_VIDEO_MOBILE = "/videos/hero-480.mp4";
const HERO_POSTER = "/videos/hero-poster.jpg";

type NetInfo = { saveData?: boolean; effectiveType?: string; addEventListener?: (t: string, f: () => void) => void; removeEventListener?: (t: string, f: () => void) => void };
const net = () => (navigator as Navigator & { connection?: NetInfo }).connection;
const MOBILE_QUERY = "(max-width: 767px)";

/** Which video file to play: none on data saver or very slow connections, a lighter file on phones. */
function pickVideo(): string | null {
  if (!HERO_VIDEO) return null;
  const c = net();
  if (c?.saveData || c?.effectiveType === "slow-2g" || c?.effectiveType === "2g") return null;
  return window.matchMedia(MOBILE_QUERY).matches ? HERO_VIDEO_MOBILE : HERO_VIDEO;
}

function subscribeVideo(cb: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", cb);
  net()?.addEventListener?.("change", cb);
  return () => {
    mq.removeEventListener("change", cb);
    net()?.removeEventListener?.("change", cb);
  };
}
const SLIDES = [
  ["/images/people/ward-team.jpg", "A doctor and nurse caring for a patient on a hospital ward", "70% 30%"],
  ["/images/people/bedside.jpg", "A doctor showing a patient her results on a tablet beside a ward monitor", "60% 35%"],
  ["/images/people/ward-round.jpg", "Two clinicians on a ward round with a patient", "75% 40%"],
] as const;
const SLIDE_MS = 7000;

function HeroBackdrop() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce || HERO_VIDEO) return;
    const id = setInterval(() => setI((x) => (x + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [reduce]);

  // Decided in the browser only (the server always renders the still frame).
  const video = useSyncExternalStore(subscribeVideo, pickVideo, () => null);

  if (HERO_VIDEO) {
    // The still frame always renders first; the video sits on top once chosen.
    // Reduced motion, data saver and very slow connections keep just the still frame.
    return (
      <>
        <Image src={HERO_POSTER} alt="" fill priority className="object-cover object-[70%_50%]" sizes="100vw" />
        {video && !reduce && (
          <video
            key={video}
            className="absolute inset-0 size-full object-cover object-[70%_50%]"
            src={video}
            poster={HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
          />
        )}
      </>
    );
  }

  return (
    <>
      {SLIDES.map(([src, alt, pos], j) => (
        <motion.div
          key={src}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: j === i ? 1 : 0, scale: j === i ? 1.08 : 1 }}
          transition={{
            opacity: { duration: 1.6, ease: "easeInOut" },
            scale: { duration: j === i ? SLIDE_MS / 1000 + 1.6 : 1.6, ease: "linear" },
          }}
        >
          <Image src={src} alt={j === 0 ? alt : ""} fill priority={j === 0} className="object-cover" style={{ objectPosition: pos }} sizes="100vw" />
        </motion.div>
      ))}
    </>
  );
}

// Spec plate along the bottom of the hero: label over value, like an equipment rating plate.
const SPECS = [
  ["Lifecycle", "Specify to upgrade, one partner"],
  ["Service lines", "Eleven, fully integrated"],
  ["Brands", "Multi-vendor servicing"],
  ["Coverage", "Accra-based, nationwide"],
] as const;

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
        <HeroBackdrop />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-ink/75 md:bg-transparent md:bg-gradient-to-r md:from-ink md:via-ink/65 md:to-ink/10" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink/70 to-transparent" aria-hidden />

      <motion.div
        className="wrap relative flex min-h-[max(680px,100dvh)] flex-col justify-center gap-7 pt-32 pb-24 md:pb-40"
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
      >
        <h1 className="display m-0 max-w-[780px] text-[44px] leading-[1.02] font-semibold md:text-[80px]">
          <SplitText text="Medical equipment that arrives, works —" immediate />{" "}
          <span className="text-mint">
            <SplitText text="and keeps working." offset={6} immediate />
          </span>
        </h1>
        <motion.p {...fade(0.7)} className="m-0 max-w-[560px] text-[19px] leading-relaxed text-[#d6e1e4]">
          Fornix supplies, installs and maintains medical technology for hospitals, laboratories and health programmes
          across Ghana.
        </motion.p>
        <motion.div {...fade(0.85)} className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-mint"
          >
            Request a quote
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <Link
            href="/support"
            className="inline-flex min-h-12 items-center rounded-full border border-white/40 bg-white/10 px-6 text-[15px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            Book a service visit
          </Link>
        </motion.div>
      </motion.div>

      <motion.dl
        {...fade(1.1)}
        className="wrap absolute inset-x-0 bottom-0 my-0 hidden grid-cols-4 md:grid"
      >
        {SPECS.map(([k, v], i) => (
          <div key={k} className={`border-t border-white/20 py-6 ${i > 0 ? "border-l pl-6" : "pr-6"}`}>
            <dt className="label text-mint">{k}</dt>
            <dd className="m-0 mt-2 text-[16px] font-medium text-white">{v}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
