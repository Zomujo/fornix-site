import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { ClosingBand } from "@/components/ClosingBand";
import { LiveMosaic } from "@/components/LiveMosaic";
import { NumberDot, SectionHead, cx } from "@/components/ui";
import { allServiceLinks, pillars, type PillarKey } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Eleven integrated healthcare service lines — equipment, engineering, diagnostics, supply chain, pharma, infrastructure, manufacturing, financing, operations, digital and consulting.",
};

const tone: Record<PillarKey, { band: string; chip: string }> = {
  equip: { band: "bg-mint", chip: "bg-mint-tint" },
  supply: { band: "bg-gold", chip: "bg-gold-tint" },
  grow: { band: "bg-coral", chip: "bg-coral-tint" },
};

const engagement = [
  ["Tell us the need", "A short call or site visit to understand caseload, space, budget and timelines."],
  ["Get a costed proposal", "Options with total cost of ownership — not just purchase price — and financing routes."],
  ["We deliver & install", "One project lead coordinates supply, works, installation and training."],
  ["We stay", "Service contracts, spare parts and upgrades for the life of the asset."],
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        lead="Everything a health facility needs to run —"
        accent="under one contract."
        intro="Eleven integrated service lines. Use one, or let us coordinate all of them so nothing falls between suppliers."
        aside={<LiveMosaic className="ml-auto hidden w-full max-w-[320px] lg:grid" />}
      >
        <div className="flex flex-wrap gap-2">
          {(Object.keys(pillars) as PillarKey[]).map((k) => (
            <a key={k} href={`#${k}`} className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-semibold hover:border-ink">
              <span className={cx("size-2.5 rounded-full", tone[k].band)} />
              {pillars[k].name}
            </a>
          ))}
        </div>
      </PageHero>

      {(Object.keys(pillars) as PillarKey[]).map((k, pi) => (
        <section key={k} id={k} className={cx("sec scroll-mt-20", pi % 2 === 1 && "bg-paper-2")}>
          <div className="wrap">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className={cx("label w-fit rounded-md px-2.5 py-1 text-ink", tone[k].band)}>Pillar 0{pi + 1}</span>
                <h2 className="display m-0 text-[34px] leading-tight font-semibold md:text-[48px]">{pillars[k].name}</h2>
              </div>
              <p className="m-0 max-w-[420px] text-[17px] leading-relaxed text-body">{pillars[k].line}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allServiceLinks
                .filter((s) => s.pillar === k)
                .map((s, i) => (
                  <Reveal key={s.slug} delay={i * 70}>
                    <Link href={s.href} className="group flex h-full min-h-[220px] flex-col gap-4 rounded-[22px] border border-line bg-card p-7 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-[0_24px_48px_-32px_rgba(12,27,36,.5)]">
                      <div className="flex items-center justify-between">
                        <span className={cx("inline-flex size-12 items-center justify-center rounded-2xl text-ink", tone[k].chip)}>
                          <Icon name={s.icon} size={22} />
                        </span>
                        <span className="label text-muted">{s.code}</span>
                      </div>
                      <h3 className="display m-0 text-[22px] leading-snug font-semibold">{s.name}</h3>
                      <p className="m-0 text-[15px] leading-relaxed text-body">{s.short}</p>
                      <span className="label mt-auto flex items-center gap-1.5 text-green">
                        Learn more <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
            </div>
          </div>
        </section>
      ))}

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Working with us" lead="Clear from" accent="the first call." />
          <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {engagement.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80} className="flex flex-col gap-3 rounded-[20px] border border-line bg-card p-6">
                <NumberDot n={i + 1} i={i} />
                <h3 className="display m-0 mt-2 text-[20px] font-semibold">{t}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-body">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
