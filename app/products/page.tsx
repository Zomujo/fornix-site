import type { Metadata } from "next";
import Image from "next/image";
import { Bell, ClipboardList, Gauge, HandHelping, ScanLine, Mic, FileText, Stethoscope, Search, ShieldCheck, Network, WifiOff, HeartPulse } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { AssetDemo } from "@/components/AssetDemo";
import { LinkAudience } from "@/components/LinkAudience";
import { ClosingBand } from "@/components/ClosingBand";
import { Button, Eyebrow, Headline, SectionHead, cx } from "@/components/ui";

export const metadata: Metadata = {
  title: "Products — Fornix Link, Fornix AI & asset tracking",
  description: "Software that makes people, patients and machines work together: Fornix Assets, Fornix Link and Fornix AI.",
};

function BrowserFrame({ src, alt, w, h, className }: { src: string; alt: string; w: number; h: number; className?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-[18px] border border-line bg-card shadow-[0_40px_80px_-40px_rgba(12,27,36,.45)]", className)}>
      <div className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-coral" />
        <span className="size-2.5 rounded-full bg-gold" />
        <span className="size-2.5 rounded-full bg-mint" />
      </div>
      <Image src={src} alt={alt} width={w} height={h} className="block h-auto w-full" sizes="(min-width: 1024px) 600px, 100vw" />
    </div>
  );
}

const products = [
  ["#link", "Fornix Link", "The network layer for private care.", "bg-gold"],
  ["#assets", "Connected asset tracking", "Every device registered, every service logged.", "bg-mint"],
  ["#ai", "Fornix AI", "The physician's medical copilot.", "bg-coral"],
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumb="Products"
        lead="Software that makes people, patients and machines"
        accent="work together."
        intro="The digital layer: software that makes people, patients and machines work together — clinician-led, and built for low-bandwidth settings."
        image={["/images/people/team-tall.jpg", "A clinician showing a patient a scan on a laptop"]}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {products.map(([href, n, d, c]) => (
            <a key={n} href={href} className="group flex flex-col gap-2 rounded-2xl border border-line bg-card p-4 transition-colors hover:border-ink">
              <span className={cx("h-1.5 w-10 rounded-full", c)} />
              <span className="display text-[17px] font-semibold">{n}</span>
              <span className="text-[13px] leading-snug text-muted">{d}</span>
            </a>
          ))}
        </div>
      </PageHero>

      {/* Assets */}
      <section id="assets" className="sec scroll-mt-20">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-6">
            <Eyebrow>Devices · Connected asset tracking</Eyebrow>
            <Headline lead="Every device registered," accent="every service logged." />
            <p className="m-0 text-[17px] leading-relaxed text-body">PPM alerts before things fail — linked directly to Fornix maintenance.</p>
            <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
              {[
                [ClipboardList, "Electronic medical records", "Clinic and hospital EMR built for Ghanaian workflows, from OPD to billing and insurance claims.", "bg-mint-tint"],
                [Bell, "Connected asset tracking", "Every device registered, every service logged, PPM alerts before things fail.", "bg-gold-tint"],
                [Gauge, "Analytics & AI", "Utilisation, uptime and clinical dashboards — with AI decision support where it is safe and validated.", "bg-sky-tint"],
                [HandHelping, "Remote monitoring", "Patient self-monitoring for hypertension and diabetes, linked back to the care team.", "bg-coral-tint"],
              ].map(([I, t, d, bg]) => {
                const Ico = I as typeof Bell;
                return (
                  <li key={t as string} className="flex flex-col gap-2.5">
                    <span className={cx("inline-flex size-10 items-center justify-center rounded-xl text-ink", bg as string)}>
                      <Ico size={20} strokeWidth={1.8} aria-hidden />
                    </span>
                    <span className="display text-[18px] font-semibold">{t as string}</span>
                    <span className="text-[15px] leading-relaxed text-body">{d as string}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <Reveal>
            <AssetDemo />
          </Reveal>
        </div>
      </section>

      {/* Link */}
      <section id="link" className="sec scroll-mt-20 bg-ink text-paper">
        <div className="wrap">
          <SectionHead dark eyebrow="Flagship · Fornix Link" lead="The network layer" accent="for private care." />
          <LinkAudience />
          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col gap-5">
              <h3 className="display m-0 text-[26px] font-semibold md:text-[32px]">
                One network for hospitals, patients, pharmacies <span className="text-mint">and insurers.</span>
              </h3>
              <p className="m-0 text-[17px] leading-relaxed text-[#c2d0d5]">
                In healthcare, fragmented information costs lives. Fornix Link connects the people and places of care into
                one ecosystem — so the right specialist, the right record and the right payment are always one step away.
              </p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px]">
                {[
                  [Search, "Find and book the right specialist — same-day"],
                  [FileText, "Real-time patient histories across facilities"],
                  [ShieldCheck, "Instant verification and claims processing"],
                  [HeartPulse, "A single, portable health profile for every patient"],
                ].map(([I, t]) => {
                  const Ico = I as typeof Search;
                  return (
                    <li key={t as string} className="flex items-center gap-3">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#132a36] text-mint">
                        <Ico size={18} aria-hidden />
                      </span>
                      {t as string}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="relative">
              <BrowserFrame src="/images/link-search.jpg" alt="Fornix Link specialist search page" w={1800} h={942} />
              <BrowserFrame src="/images/link-dashboard.jpg" alt="Fornix Link doctor dashboard with appointments" w={1400} h={1237} className="absolute -bottom-12 -left-6 hidden w-[46%] md:block" />
            </div>
          </div>
        </div>
      </section>

      {/* AI */}
      <section id="ai" className="sec scroll-mt-20">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="order-2 lg:order-1">
            <BrowserFrame src="/images/ai-diagnosis.jpg" alt="Fornix AI differential diagnosis view" w={1600} h={1293} />
          </Reveal>
          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <Eyebrow>Fornix AI · Medical copilot</Eyebrow>
            <Headline lead="Less typing." accent="More care." />
            <p className="m-0 text-[17px] leading-relaxed text-body">
              The physician&apos;s digital partner: it listens to the consultation, drafts the note and offers a reasoned
              differential — while the clinician stays firmly in charge.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                [Mic, "Ambient conversation capture", "bg-coral-tint"],
                [Stethoscope, "Differential diagnosis support", "bg-mint-tint"],
                [ScanLine, "Import patient summaries", "bg-sky-tint"],
                [FileText, "Automated clinical notes", "bg-gold-tint"],
              ].map(([I, t, bg]) => {
                const Ico = I as typeof Mic;
                return (
                  <div key={t as string} className={cx("flex items-center gap-3 rounded-2xl p-4", bg as string)}>
                    <Ico size={20} className="shrink-0 text-ink" aria-hidden />
                    <span className="text-[15px] font-semibold">{t as string}</span>
                  </div>
                );
              })}
            </div>
            <div>
              <Button href="https://fornixintelligence.com" arrow>
                Try Fornix AI
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* principles */}
      <section className="sec bg-paper-2">
        <div className="wrap">
          <SectionHead eyebrow="Built responsibly" lead="Clinician-led." accent="Data stays protected." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Stethoscope, "Designed by doctors", "Physician-founded, built around real clinical workflows."],
              [ShieldCheck, "Privacy by design", "Aligned with Ghana's Data Protection Act."],
              [Network, "Interoperable", "Standards-based data exchange; DICOM and HL7/FHIR where supported."],
              [WifiOff, "Works offline", "Built for low-bandwidth settings and unreliable power."],
            ].map(([I, t, d], i) => {
              const Ico = I as typeof Network;
              return (
                <Reveal key={t as string} delay={i * 70} className="flex flex-col gap-3 rounded-[22px] bg-card p-7">
                  <Ico size={26} className="text-green" strokeWidth={1.7} aria-hidden />
                  <h3 className="display m-0 text-[20px] font-semibold">{t as string}</h3>
                  <p className="m-0 text-[15px] leading-relaxed text-body">{d as string}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="h-20 md:h-28" />
      <ClosingBand
        title="Join the Fornix Link network."
        body="Facilities: fill gaps in your rota. Doctors: build a flexible practice."
        image="/images/people/clinic-doctor.jpg"
        alt="A smiling doctor in a white coat holding notes"
      />
    </>
  );
}
