import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { HashTarget } from "@/components/HashTarget";
import { Plans } from "@/components/Plans";
import { ClosingBand } from "@/components/ClosingBand";
import { Button, Check, SectionHead, accents, cx } from "@/components/ui";
import { getService, linkFor, pillars, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.name, description: s.intro } : {};
}

const pillarTone = { equip: "bg-mint", supply: "bg-gold", grow: "bg-coral" } as const;

function EquipmentExtra() {
  const cats = [
    ["imaging", "Imaging & radiology", "Digital X-ray · ultrasound · C-arm · mammography · CT", "bg-sky-tint"],
    ["critical-care", "Theatre & critical care", "Anaesthesia machines · ventilators · OT tables & lights · defibrillators", "bg-coral-tint"],
    ["laboratory", "Laboratory & diagnostics", "Haematology · chemistry · immunoassay · point-of-care", "bg-gold-tint"],
    ["monitoring", "Patient monitoring", "Multiparameter monitors · ECG · central stations · infusion pumps", "bg-mint-tint"],
    ["maternal-neonatal", "Maternal & neonatal", "Incubators · radiant warmers · phototherapy · CTG · delivery beds", "bg-coral-tint"],
    ["infrastructure", "Hospital infrastructure", "Sterilisation · oxygen & medical gas · beds · power backup", "bg-sky-tint"],
  ];
  const options = [
    ["Option A", "Buy outright", "Own the asset from day one. Add a service contract to protect it.", "bg-card border border-line"],
    ["Option B", "Lease", "Spread cost over the asset's working life through authorised finance partners, with maintenance bundled in.", "bg-sky-tint"],
    ["Option C", "Managed / pay-per-use", "We place, run and maintain the equipment; you pay per test or scan. Ideal for diagnostics.", "bg-gold-tint"],
  ];
  return (
    <>
      <section className="sec border-t border-line">
        <div className="wrap">
          <SectionHead eyebrow="Equipment portfolio" lead="From a single monitor to" accent="a fully equipped theatre." />
          <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl bg-ink px-6 py-5 text-paper">
            <span className="label text-mint">Every unit ships with</span>
            {["Installation & acceptance test", "Clinical user training", "Manufacturer warranty", "First-year PPM schedule", "Digital service record"].map((t) => (
              <span key={t} className="flex items-center gap-2 text-[15px]">
                <Check className="text-gold" /> {t}
              </span>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cats.map(([id, t, d, bg], i) => (
              // The home page equipment cards link here; the chosen category gets a ring.
              <HashTarget key={id} id={id}>
                <Reveal delay={i * 60} className={cx("flex h-full flex-col gap-3 rounded-[22px] p-7", bg)}>
                  <span className="label text-green">Cat. 0{i + 1}</span>
                  <h3 className="display m-0 text-[22px] font-semibold">{t}</h3>
                  <p className="m-0 text-[15px] leading-relaxed text-body">{d}</p>
                </Reveal>
              </HashTarget>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-body">
            Have a tender or specification already?{" "}
            <Link href="/contact" className="font-semibold text-green underline">
              Send it
            </Link>{" "}
            — we source to spec, including equipment not listed here.
          </p>
        </div>
      </section>
      <section className="sec bg-paper-2">
        <div className="wrap">
          <SectionHead eyebrow="Ways to acquire" lead="Equipment shouldn't wait for" accent="a capital budget." />
          <div className="grid gap-4 lg:grid-cols-3">
            {options.map(([k, t, d, tone]) => (
              <div key={k} className={cx("flex flex-col gap-3 rounded-[22px] p-7", tone)}>
                <span className="label text-green">{k}</span>
                <h3 className="display m-0 text-[26px] font-semibold">{t}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-body">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[13px] text-muted">
            Lease and financing arrangements are provided through appropriately authorised financial institutions and are
            subject to their approval.
          </p>
        </div>
      </section>
    </>
  );
}

function PppExtra() {
  const models = [
    ["Managed equipment services", "We supply, maintain and refresh equipment for a fixed periodic fee.", "bg-mint"],
    ["Equipment leasing", "Spread cost over the asset's useful life with service bundled in.", "bg-sky"],
    ["Concessions & PPPs", "Partner with government to build and run diagnostic or specialist services.", "bg-gold"],
    ["Joint ventures", "Co-invest with hospitals in new service lines and share the upside.", "bg-coral text-white"],
  ];
  return (
    <section id="ppp" className="sec bg-ink text-paper">
      <div className="wrap">
        <SectionHead dark eyebrow="Financing models" lead="Pay from the services" accent="you deliver." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {models.map(([t, d, bg], i) => (
            <Reveal key={t} delay={i * 80} className={cx("flex min-h-[220px] flex-col justify-between gap-6 rounded-[22px] p-6 text-ink", bg)}>
              <span className="label opacity-70">Model 0{i + 1}</span>
              <div>
                <h3 className="display m-0 text-[21px] font-semibold">{t}</h3>
                <p className="m-0 mt-2 text-[14px] leading-relaxed opacity-85">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const p = pillars[s.pillar];

  return (
    <>
      <PageHero
        crumb={s.name}
        lead={s.lead}
        accent={s.accent}
        intro={s.intro}
        image={s.image}
        aside={
          <div className="relative ml-auto hidden w-full max-w-[340px] lg:block">
            <div className={cx("flex aspect-square items-center justify-center rounded-[32px]", pillarTone[s.pillar])}>
              <span className="inline-flex size-36 items-center justify-center rounded-full bg-ink text-paper">
                <Icon name={s.icon} size={64} strokeWidth={1.4} />
              </span>
            </div>
            <span className="label absolute top-5 left-5 rounded-md bg-card px-2.5 py-1 text-ink">{s.code}</span>
            <span className="absolute -bottom-6 -left-6 size-20 rounded-full bg-gold" aria-hidden />
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button href={`/contact?service=${s.slug}`} arrow>
            Request a quote
          </Button>
          <Button href="/support" variant="outline">
            Book a service visit
          </Button>
        </div>
        <span className="label flex items-center gap-2 text-muted">
          <span className={cx("size-2 rounded-full", pillarTone[s.pillar])} /> {p.name}
        </span>
      </PageHero>

      {/* outcomes */}
      <section className="border-b border-line bg-card">
        <div className="wrap grid divide-line sm:grid-cols-3 sm:divide-x">
          {s.outcomes.map(([n, l]) => (
            <div key={l} className="flex flex-col gap-1 py-8 sm:px-8 sm:first:pl-0">
              <span className="display text-[36px] leading-none font-bold text-green">{n}</span>
              <span className="text-[15px] text-body">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* included */}
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="What's included" lead="Everything you need," accent="nothing you don't." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.included.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 70} className="flex flex-col gap-3 rounded-[22px] border border-line bg-card p-7">
                <span className={cx("inline-flex size-9 items-center justify-center rounded-full", accents[i % 4].solid, accents[i % 4].text)}>
                  <Check className="size-4" />
                </span>
                <h3 className="display m-0 mt-1 text-[20px] font-semibold">{t}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-body">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="sec bg-ink text-paper">
        <div className="wrap">
          <SectionHead dark eyebrow="How it works" lead="Four steps," accent="one accountable team." />
          <ol className="relative m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            <span className="absolute top-7 right-8 left-8 hidden h-0.5 bg-[#23404d] lg:block" aria-hidden />
            {s.steps.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 90} className="relative flex flex-col gap-3">
                <span className={cx("display relative inline-flex size-14 items-center justify-center rounded-full text-[20px] font-bold", accents[i % 4].solid, accents[i % 4].text)}>
                  {i + 1}
                </span>
                <h3 className="display m-0 mt-2 text-[22px] font-semibold">{t}</h3>
                <p className="m-0 text-[15px] text-[#a9b9bf]">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {s.extra === "plans" && (
        <section id="plans" className="sec scroll-mt-20">
          <div className="wrap">
            <SectionHead eyebrow="Service plans" lead="Choose your" accent="level of cover." />
            <Plans />
          </div>
        </section>
      )}
      {s.extra === "equipment" && <EquipmentExtra />}
      {s.extra === "ppp" && <PppExtra />}

      {/* who + faq */}
      <section className="sec">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-5">
            <SectionHead eyebrow="Built for" lead="Who this" accent="is for." />
            <ul className="-mt-6 m-0 flex list-none flex-col gap-2 p-0">
              {s.forWho.map((w, i) => (
                <li key={w} className="flex items-center gap-3 rounded-2xl bg-card px-5 py-4 text-[16px] font-medium">
                  <span className={cx("size-2.5 rounded-full", accents[i % 4].solid)} />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 lg:pt-[118px]">
            <span className="label mb-2 text-green">Questions</span>
            {s.faqs.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group rounded-2xl border border-line bg-card px-6 py-5">
                <summary className="display flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="text-[26px] leading-none text-green transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="m-0 mt-3 text-[15px] leading-relaxed text-body">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* related */}
      <section className="sec border-t border-line pt-16 md:pt-20">
        <div className="wrap">
          <h2 className="display m-0 mb-8 text-[28px] font-semibold">Works well with</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {s.related.map((slug) => {
              const r = linkFor(slug)!;
              return (
                <Link key={slug} href={r.href} className="group flex items-center gap-4 rounded-[20px] border border-line bg-card p-5 transition-colors hover:border-ink">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mint-tint text-green">
                    <Icon name={r.icon} size={22} />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="text-[16px] font-semibold leading-snug">{r.name}</span>
                    <span className="text-[13px] text-muted">{r.short}</span>
                  </span>
                  <ArrowUpRight size={18} className="text-muted group-hover:text-green" aria-hidden />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {s.image?.[0] === "/images/people/team-tall.jpg" ? (
        <ClosingBand image="/images/people/consultation.jpg" alt="A doctor in conversation with a patient at a clinic desk" />
      ) : (
        <ClosingBand />
      )}
    </>
  );
}
