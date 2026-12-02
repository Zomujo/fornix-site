import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/Icon";
import { AssetDemo } from "@/components/AssetDemo";
import { ClosingBand } from "@/components/ClosingBand";
import { Wayfinding } from "@/components/home/Wayfinding";
import { EquipmentLineup } from "@/components/home/EquipmentLineup";
import { HomeHero } from "@/components/home/HomeHero";
import { TrolleyProcession, TrolleySwipe } from "@/components/home/TrolleyProcession";
import { AudienceSwitcher } from "@/components/home/AudienceSwitcher";
import { FadeIn, Float, ParallaxBg, RevealImage, Spotlight, Stagger, StaggerItem } from "@/components/motion";
import { Button, Eyebrow, Headline, SectionHead, cx } from "@/components/ui";
import { allServiceLinks, pillars, type PillarKey } from "@/lib/services";

const uptime = [
  ["PPM", "Planned preventive maintenance", "Scheduled servicing to manufacturer intervals, so failures are prevented, not repaired."],
  ["CAL", "Calibration & safety testing", "Performance verification and electrical safety tests with traceable equipment and certificates."],
  ["FIX", "Breakdown repair", "On-site diagnosis and repair, or collection to our workshop — with loan units where available."],
  ["SPR", "Genuine spare parts", "Parts, probes, sensors and batteries stocked locally for common models."],
];

const pillarStyle: Record<PillarKey, { band: string; chip: string; glow: string }> = {
  equip: { band: "bg-mint", chip: "bg-mint-tint", glow: "rgba(126,223,182,.25)" },
  supply: { band: "bg-gold", chip: "bg-gold-tint", glow: "rgba(240,178,59,.22)" },
  grow: { band: "bg-coral", chip: "bg-coral-tint", glow: "rgba(239,110,78,.2)" },
};

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* ───────── How we work: trolley procession ───────── */}
      <section className="sec pb-0 md:pb-0">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 md:mb-4 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div className="flex flex-col gap-4">
              <Eyebrow>How we work</Eyebrow>
              <Headline lead="One accountable partner for" accent="the whole life of your equipment." />
            </div>
            <FadeIn delay={200}>
              <p className="m-0 text-[18px] leading-relaxed text-body lg:pb-2">
                Most equipment fails in the gaps between supplier, installer and repairer. We close them — from the
                first specification to the last spare part.
              </p>
            </FadeIn>
          </div>
        </div>
        <div className="hidden lg:block">
          <TrolleyProcession />
        </div>
        <div className="wrap pb-20 lg:hidden">
          <TrolleySwipe />
        </div>
      </section>

      {/* ───────── Wayfinding signs ───────── */}
      <Wayfinding />

      {/* ───────── Equipment line-up ───────── */}
      <section className="sec">
        <div className="wrap">
          <div className="mb-14 grid items-end gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div className="flex flex-col gap-4">
              <Eyebrow rule={false}>Equipment portfolio</Eyebrow>
              <Headline lead="From a single monitor to" accent="a fully equipped theatre." />
            </div>
            <FadeIn delay={200} className="flex flex-col items-start gap-6 lg:pb-2">
              <p className="m-0 text-[18px] leading-relaxed text-body">
                Specification, supply, installation and commissioning of medical devices — from single units to complete
                departments — backed by training and warranty support.
              </p>
              <Button href="/services/medical-equipment" arrow>
                Browse equipment
              </Button>
            </FadeIn>
          </div>
          <EquipmentLineup />
        </div>
      </section>

      {/* ───────── Clinical engineering: uptime ───────── */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="absolute inset-0 bg-[radial-gradient(70%_90%_at_0%_0%,rgba(18,122,94,.45),transparent_65%)]" aria-hidden />
        <div className="wrap relative grid gap-14 py-24 md:py-32 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div className="flex flex-col">
            <Eyebrow dark rule={false}>
              Clinical engineering
            </Eyebrow>
            <Headline dark lead="Uptime is" accent="the product." className="mt-4" />
            <FadeIn>
              <p className="m-0 mt-6 max-w-[520px] text-[18px] leading-relaxed text-[#c2d0d5]">
                An idle scanner is a patient sent home. Our biomedical engineers keep your equipment calibrated, safe and in
                service — whoever supplied it.
              </p>
            </FadeIn>
            <Stagger as="ol" className="m-0 mt-10 flex list-none flex-col border-t border-white/15 p-0">
              {uptime.map(([code, t, d]) => (
                <StaggerItem as="li" key={code} className="grid grid-cols-[64px_1fr] gap-4 border-b border-white/15 py-5">
                  <span className="pt-1 font-mono text-[12px] tracking-[0.14em] text-mint">{code}</span>
                  <span className="flex flex-col gap-1">
                    <span className="text-[17px] font-semibold text-white">{t}</span>
                    <span className="text-[15px] leading-relaxed text-[#a9b9bf]">{d}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
            <FadeIn className="mt-10 flex flex-wrap gap-3">
              <Button href="/services/clinical-engineering#plans" variant="white" arrow>
                See maintenance plans
              </Button>
              <Button href="/support" variant="outline-light">
                Report a fault
              </Button>
            </FadeIn>
          </div>
          <FadeIn className="flex flex-col gap-4 lg:pt-2">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[16px] lg:aspect-auto lg:flex-1">
              <Image
                src="/images/menu/equip.jpg"
                alt="A biomedical engineer testing a patient monitor on a hospital ward"
                fill
                className="object-cover object-[50%_30%]"
                sizes="(min-width: 1024px) 560px, 100vw"
              />
            </div>
            <p className="m-0 flex items-baseline gap-3 border-t border-white/15 pt-4 text-[15px] text-[#c2d0d5]">
              <span className="font-mono text-[12px] tracking-[0.14em] text-mint">MULTI-VENDOR</span>
              We service the brands you already own.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ───────── Capabilities ───────── */}
      <section className="sec">
        <div className="wrap">
          <SectionHead
            eyebrow="What we do"
            lead="Ten capabilities."
            accent="One healthcare group."
            action={
              <FadeIn>
                <Button href="/services" variant="outline">
                  All services
                </Button>
              </FadeIn>
            }
          />
          <Stagger className="grid gap-5 lg:grid-cols-3">
            {(Object.keys(pillars) as PillarKey[]).map((k, pi) => (
              <StaggerItem key={k}>
                <Spotlight color={pillarStyle[k].glow} className="flex h-full flex-col overflow-hidden rounded-[24px] bg-card">
                  <div className={cx("relative overflow-hidden p-6", pillarStyle[k].band)}>
                    <span className="absolute -right-6 -bottom-10 size-28 rounded-full bg-white/25" aria-hidden />
                    <div className="label text-ink/70">0{pi + 1}</div>
                    <h3 className="display m-0 mt-1 text-[24px] font-semibold">{pillars[k].name}</h3>
                  </div>
                  <ul className="m-0 flex list-none flex-col p-3">
                    {allServiceLinks
                      .filter((s) => s.pillar === k)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link href={s.href} className="group flex items-center gap-3.5 rounded-2xl p-3 transition-colors hover:bg-paper">
                            <span className={cx("inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-ink transition-transform group-hover:scale-110 group-hover:-rotate-6", pillarStyle[k].chip)}>
                              <Icon name={s.icon} size={19} />
                            </span>
                            <span className="flex flex-1 flex-col">
                              <span className="text-[15px] leading-snug font-semibold">{s.name}</span>
                              <span className="text-[13px] leading-snug text-muted">{s.short}</span>
                            </span>
                            <ArrowUpRight size={18} className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green" aria-hidden />
                          </Link>
                        </li>
                      ))}
                  </ul>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ───────── Who we serve ───────── */}
      <section className="sec bg-paper-2">
        <div className="wrap">
          <SectionHead eyebrow="Who we serve" lead="Built for the way Ghana's health system" accent="actually buys and runs." />
          <FadeIn>
            <AudienceSwitcher />
          </FadeIn>
        </div>
      </section>

      {/* ───────── Human story band ───────── */}
      <section className="relative isolate overflow-hidden">
        <ParallaxBg amount={10}>
          <Image src="/images/people/consultation.jpg" alt="A doctor in conversation with a patient at a clinic desk" fill className="object-cover object-[30%_40%]" sizes="100vw" />
        </ParallaxBg>
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ink via-ink/80 to-ink/5" aria-hidden />
        <div className="wrap flex min-h-[620px] items-center justify-end py-24">
          <div className="flex max-w-[560px] flex-col gap-6 text-paper">
            <Eyebrow dark>Why we exist</Eyebrow>
            <Headline dark lead="Healthcare in Ghana shouldn't stop" accent="because a machine did." />
            <FadeIn>
              <p className="m-0 text-[17px] leading-relaxed text-[#d6e1e4]">
                Fornix was founded by clinicians who watched donated equipment gather dust and patients get referred for want
                of a spare part. We exist to close the gap between buying medical technology and actually using it —
                reliably, for years.
              </p>
            </FadeIn>
            <FadeIn>
              <Button href="/about" variant="outline-light" arrow>
                About Fornix
              </Button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ───────── Digital ───────── */}
      <section className="sec">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-6">
            <Eyebrow>Digital health & AI</Eyebrow>
            <Headline lead="Fornix Link: the network layer" accent="for private care." />
            <FadeIn>
              <p className="m-0 text-[18px] leading-relaxed text-body">
                A virtual practice platform connecting doctors with private hospitals and clinics — plus EMR, connected
                devices and analytics that make every machine you own smarter.
              </p>
            </FadeIn>
            <Stagger className="grid gap-3 sm:grid-cols-2">
              <StaggerItem>
                <Spotlight color="rgba(240,178,59,.3)" className="flex h-full flex-col justify-between gap-4 rounded-[20px] bg-gold-tint p-5">
                  <span className="label text-green">Flagship · Fornix Link</span>
                  <span className="display text-[18px] leading-snug font-semibold">Locum shifts, specialist sessions and teleconsultations.</span>
                  <span className="text-[13px] text-body">Matched and managed in one place.</span>
                </Spotlight>
              </StaggerItem>
              <StaggerItem>
                <Spotlight className="flex h-full flex-col justify-between gap-4 rounded-[20px] bg-ink p-5 text-paper">
                  <span className="label text-gold">Connected asset tracking</span>
                  <span className="display text-[18px] leading-snug font-semibold">Every device registered, every service logged.</span>
                  <span className="text-[13px] text-[#a9b9bf]">Tap the phone to try it →</span>
                </Spotlight>
              </StaggerItem>
            </Stagger>
            <FadeIn>
              <Button href="/products" arrow>
                Discover Fornix Link
              </Button>
            </FadeIn>
          </div>
          <Float distance={14}>
            <AssetDemo />
          </Float>
        </div>
      </section>

      {/* ───────── Careers ───────── */}
      <section className="sec border-t border-line">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid grid-cols-2 gap-4">
            <RevealImage src="/images/people/nurse.jpg" alt="A smiling health worker in scrubs" className="aspect-[4/5] rounded-[24px]" sizes="(min-width: 1024px) 260px, 45vw" parallax={6} />
            <RevealImage src="/images/people/staff.jpg" alt="A smiling young professional in a shirt and tie" className="mt-10 aspect-[4/5] rounded-[24px]" sizes="(min-width: 1024px) 260px, 45vw" parallax={12} />
          </div>
          <div className="flex flex-col gap-6">
            <Eyebrow>Careers</Eyebrow>
            <Headline lead="Biomedical engineers," accent="we're hiring." />
            <FadeIn>
              <p className="m-0 text-[18px] leading-relaxed text-body">
                Join a team that keeps Ghana&apos;s hospitals running. Training, OEM certifications and real responsibility
                from day one.
              </p>
            </FadeIn>
            <FadeIn>
              <Button href="/about#careers" variant="outline" arrow>
                See open roles
              </Button>
            </FadeIn>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
