"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE } from "../motion";
import { cx } from "../ui";
import { linkFor } from "@/lib/services";

const AUD = [
  {
    k: "public",
    label: "Public hospital",
    title: "Tender-ready supply, and service that lasts the contract.",
    body: "Supply, installation and multi-year service contracts — with every intervention recorded against the asset.",
    picks: ["medical-equipment", "clinical-engineering", "infrastructure", "supply-chain"],
  },
  {
    k: "private",
    label: "Private hospital or clinic",
    title: "Equipment, financing and service plans that protect revenue.",
    body: "Equipment specified to your caseload, acquisition options that don't wait for a capital budget, and Fornix Link to fill gaps in your rota.",
    picks: ["medical-equipment", "financing-ppp", "clinical-engineering", "digital-health"],
  },
  {
    k: "lab",
    label: "Lab or diagnostic centre",
    title: "Analysers, reagent supply and turnkey set-ups.",
    body: "Analysers on purchase or reagent-rental terms, the reliable reagent supply that keeps results flowing, and turnkey lab and imaging set-ups.",
    picks: ["diagnostics-laboratory", "pharmaceuticals", "financing-ppp", "clinical-engineering"],
  },
  {
    k: "ngo",
    label: "NGO or development partner",
    title: "Programme procurement, implementation support and M&E.",
    body: "Compliant sourcing, last-mile distribution, installation and training — with the monitoring and evaluation your programme needs.",
    picks: ["supply-chain", "consulting-training", "medical-equipment", "pharmaceuticals"],
  },
  {
    k: "gov",
    label: "Government or agency",
    title: "Infrastructure, managed equipment services and concessions.",
    body: "Turnkey facilities, managed equipment services and PPP structures — designed, equipped, financed and maintained by one accountable partner.",
    picks: ["infrastructure", "financing-ppp", "consulting-training", "manufacturing"],
  },
];

/** Photo for each audience: [src, alt, focal point]. */
const PHOTOS: Record<string, [string, string, string]> = {
  public: ["/images/audience/public.jpg", "Nurses at a nursing station on a public hospital ward", "50% 50%"],
  private: ["/images/audience/private.jpg", "A doctor discussing an ultrasound scan with a patient in a private clinic", "50% 50%"],
  lab: ["/images/audience/lab.jpg", "A lab technician loading blood samples into an automated analyser", "50% 50%"],
  ngo: ["/images/audience/ngo.jpg", "A health worker registering mothers and babies at a community outreach day", "38% 50%"],
  gov: ["/images/audience/gov.jpg", "Officials reviewing plans for a new hospital", "58% 50%"],
};

export function AudienceSwitcher() {
  const [i, setI] = useState(0);
  const a = AUD[i];
  const tabs = useRef<HTMLDivElement>(null);
  const go = (n: number) => setI((n + AUD.length) % AUD.length);

  // Keep the active tab visible in the scrolling tab bar (phones).
  useEffect(() => {
    const bar = tabs.current;
    const btn = bar?.children[i] as HTMLElement | undefined;
    if (!bar || !btn) return;
    bar.scrollTo({ left: btn.offsetLeft - bar.clientWidth / 2 + btn.clientWidth / 2, behavior: "smooth" });
  }, [i]);

  function onKey(e: KeyboardEvent) {
    if (e.key === "ArrowRight") go(i + 1);
    if (e.key === "ArrowLeft") go(i - 1);
  }

  // Horizontal swipe on the photo/text changes audience; vertical scrolling is left alone.
  function onPanEnd(_: PointerEvent, info: PanInfo) {
    const { x, y } = info.offset;
    if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y) * 1.2) return;
    go(x < 0 ? i + 1 : i - 1);
  }

  return (
    <div className="flex flex-col gap-10">
      <div
        ref={tabs}
        role="tablist"
        aria-label="I run a…"
        onKeyDown={onKey}
        className="-mx-5 flex overflow-x-auto border-b border-line px-5 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {AUD.map((x, j) => (
          <button
            key={x.k}
            role="tab"
            id={`aud-${x.k}`}
            aria-selected={i === j}
            aria-controls="aud-panel"
            tabIndex={i === j ? 0 : -1}
            onClick={() => setI(j)}
            className={cx(
              "relative shrink-0 px-5 pt-2 pb-4 text-[16px] font-medium whitespace-nowrap transition-colors first:pl-0",
              i === j ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {x.label}
            {i === j && (
              <motion.span layoutId="aud-underline" className={cx("absolute right-5 bottom-0 h-[3px] bg-green", j === 0 ? "left-0" : "left-5")} transition={{ duration: 0.35, ease: EASE }} />
            )}
          </button>
        ))}
      </div>

      <motion.div
        id="aud-panel"
        role="tabpanel"
        aria-labelledby={`aud-${a.k}`}
        onPanEnd={onPanEnd}
        style={{ touchAction: "pan-y" }}
        className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16"
      >
        <div className="flex flex-col gap-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-paper-2">
          <AnimatePresence initial={false}>
            <motion.div
              key={a.k}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <Image
                src={PHOTOS[a.k][0]}
                alt={PHOTOS[a.k][1]}
                fill
                draggable={false}
                className="object-cover select-none"
                style={{ objectPosition: PHOTOS[a.k][2] }}
                sizes="(min-width: 1024px) 620px, 100vw"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        {/* position dots + swipe hint (phones) */}
        <div className="flex items-center justify-between lg:hidden">
          <div className="flex gap-1.5">
            {AUD.map((x, j) => (
              <button
                key={x.k}
                type="button"
                aria-label={x.label}
                onClick={() => go(j)}
                className={cx("h-1.5 rounded-full transition-all duration-300", j === i ? "w-6 bg-green" : "w-1.5 bg-line")}
              />
            ))}
          </div>
          <span className="label text-[10px] text-muted">Swipe for more ↔</span>
        </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={a.k}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex flex-col gap-5 lg:pt-2"
          >
            <h3 className="display m-0 text-[28px] leading-tight font-semibold text-balance md:text-[34px]">{a.title}</h3>
            <p className="m-0 text-[17px] leading-relaxed text-body">{a.body}</p>
            <div className="mt-3">
              <div className="label mb-2 text-muted">Where we&apos;d start</div>
              <ul className="m-0 flex list-none flex-col border-t border-line p-0">
                {a.picks.map((slug) => {
                  const s = linkFor(slug)!;
                  return (
                    <li key={slug} className="border-b border-line">
                      <Link href={s.href} className="group flex items-center justify-between gap-4 py-3.5 text-[16px] font-medium transition-colors hover:text-green">
                        {s.name}
                        <ArrowRight size={17} className="shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-green" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
