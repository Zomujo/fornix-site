import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ClosingBand } from "@/components/ClosingBand";
import { Button, Eyebrow, SectionHead, accents, cx } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Fornix was founded by clinicians to close the gap between buying medical technology and actually using it — reliably, for years.",
};

const values = [
  ["Clinically led", "Every decision tested against one question: does it help the patient in front of the clinician?"],
  ["Accountable for life", "We judge ourselves on uptime years later, not on the day of delivery."],
  ["Honest & compliant", "Transparent pricing, licensed products and full regulatory compliance."],
];



export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        lead="Healthcare in Ghana shouldn't stop"
        accent="because a machine did."
        intro="Fornix was founded by clinicians who watched donated equipment gather dust and patients get referred for want of a spare part. We exist to close the gap between buying medical technology and actually using it — reliably, for years."
        image={["/images/people/ward-round.jpg", "Two clinicians on a ward round with a patient"]}
      />

      <section className="sec">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <Image src="/images/people/consultation.jpg" alt="A doctor consulting with a patient in a Ghanaian clinic" width={1800} height={1200} className="h-auto w-full rounded-[28px] object-cover" sizes="(min-width: 1024px) 600px, 100vw" />
            <span className="absolute -right-5 -bottom-5 size-24 rounded-full bg-gold" aria-hidden />
          </Reveal>
          <div className="flex flex-col gap-6">
            <Eyebrow>Our mission</Eyebrow>
            <p className="display m-0 text-[30px] leading-[1.15] font-semibold text-balance md:text-[40px]">
              Keep life-saving technology working <span className="text-green">where it is needed most.</span>
            </p>
            <p className="m-0 text-[17px] leading-relaxed text-body">
              Today we bring equipment, engineering, infrastructure, financing and digital tools together in one healthcare
              group — so hospitals, labs and programmes have one partner accountable for the outcome.
            </p>
          </div>
        </div>
      </section>

      <section className="sec bg-ink text-paper">
        <div className="wrap">
          <SectionHead dark eyebrow="Values" lead="What we" accent="stand for." />
          <div className="grid gap-4 md:grid-cols-3">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 80} className="flex flex-col gap-4 rounded-[22px] border border-[#23404d] bg-[#0f2430] p-7">
                <span className={cx("size-10 rounded-full", accents[i].solid)} aria-hidden />
                <h3 className="display m-0 text-[21px] font-semibold">{t}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-[#a9b9bf]">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[auto_1fr]">
          <div className="relative flex size-56 items-center justify-center overflow-hidden rounded-[32px] bg-ink md:size-72" aria-hidden>
            <span className="absolute -right-8 -bottom-8 size-28 rounded-full bg-gold" />
            <span className="absolute -top-6 -left-6 size-20 rounded-full bg-green" />
            <span className="display relative text-[88px] font-bold text-paper">TD</span>
          </div>
          <Reveal className="flex flex-col gap-5">
            <Eyebrow>Leadership</Eyebrow>
            <h2 className="display m-0 text-[32px] font-semibold md:text-[44px]">{site.founder}</h2>
            <p className="label m-0 text-green">Founder &amp; CEO · Physician, MPH</p>
            <p className="m-0 max-w-[640px] text-[17px] leading-relaxed text-body">
              Physician and founder of Fornix, leading a team that brings equipment, engineering, infrastructure, financing
              and digital tools together for Ghana&apos;s health facilities.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="careers" className="sec scroll-mt-20 pt-0 md:pt-0">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-[28px] bg-gold p-8 md:grid-cols-[1.5fr_auto] md:p-12">
            <div className="flex flex-col gap-3">
              <span className="label text-ink/70">Careers</span>
              <h2 className="display m-0 text-[30px] leading-tight font-semibold md:text-[42px]">Biomedical engineers, we&apos;re hiring.</h2>
              <p className="m-0 max-w-[560px] text-[17px] leading-relaxed text-ink/80">
                Join a team that keeps Ghana&apos;s hospitals running. Training, OEM certifications and real responsibility
                from day one.
              </p>
            </div>
            <Button href={`mailto:${site.email}?subject=Careers`} variant="ink" arrow>
              See open roles
            </Button>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
