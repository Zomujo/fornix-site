import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AssetDemo } from "@/components/AssetDemo";
import { ClosingBand } from "@/components/ClosingBand";
import { Wayfinding } from "@/components/home/Wayfinding";
import { EquipmentLineup } from "@/components/home/EquipmentLineup";
import { Heartbeat } from "@/components/home/Heartbeat";
import { HomeHero } from "@/components/home/HomeHero";
import { TrolleyProcession, TrolleySwipe } from "@/components/home/TrolleyProcession";
import { AudienceSwitcher } from "@/components/home/AudienceSwitcher";
import { FadeIn, RevealImage, Stagger, StaggerItem } from "@/components/motion";
import { Button, Eyebrow, Headline } from "@/components/ui";

const uptime = [
  ["PPM", "Planned preventive maintenance", "Scheduled servicing to manufacturer intervals, so failures are prevented, not repaired."],
  ["CAL", "Calibration & safety testing", "Performance verification and electrical safety tests with traceable equipment and certificates."],
  ["FIX", "Breakdown repair", "On-site diagnosis and repair, or collection to our workshop — with loan units where available."],
  ["SPR", "Genuine spare parts", "Parts, probes, sensors and batteries stocked locally for common models."],
];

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

      {/* ───────── Who we serve ───────── */}
      <section className="sec bg-paper-2">
        <div className="wrap">
          <div className="mb-12 flex flex-col gap-4">
            <Eyebrow rule={false}>Who we serve</Eyebrow>
            <Headline lead="Built for the way Ghana's health system" accent="actually buys and runs." className="max-w-[900px]" />
          </div>
          <FadeIn>
            <AudienceSwitcher />
          </FadeIn>
        </div>
      </section>

      {/* ───────── Why we exist: flatline to heartbeat ───────── */}
      <Heartbeat />

      {/* ───────── Digital: live asset-tracking demo ───────── */}
      <section className="sec bg-paper-2">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 lg:mb-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div className="flex flex-col gap-4">
              <Eyebrow rule={false}>Digital health · Connected asset tracking</Eyebrow>
              <Headline lead="Every device registered," accent="every service logged." />
            </div>
            <FadeIn delay={150} className="flex flex-col gap-4 lg:pb-2">
              <p className="m-0 text-[18px] leading-relaxed text-body">
                <span className="font-semibold text-ink">Try the demo below:</span>
                <span className="hidden lg:inline"> in the hospital&apos;s equipment list, click “Report fault” next to any machine, then click “Send engineer” to fix it.</span>
                <span className="lg:hidden"> tap any machine in the hospital&apos;s equipment list, report a fault, then send an engineer to fix it.</span>
              </p>
              <Link href="/products" className="group inline-flex w-fit items-center gap-2 text-[15px] font-semibold text-green">
                Discover Fornix Link &amp; Fornix AI
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </FadeIn>
          </div>
          <FadeIn className="hidden lg:block">
            <AssetDemo variant="laptop" />
          </FadeIn>
          <FadeIn className="lg:hidden">
            <AssetDemo />
          </FadeIn>
        </div>
      </section>

      {/* ───────── Careers ───────── */}
      <section className="sec border-t border-line">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid grid-cols-2 gap-4">
            <RevealImage src="/images/people/nurse.jpg" alt="A smiling health worker in scrubs" className="aspect-[4/5] rounded-[24px]" sizes="(min-width: 1024px) 260px, 45vw" parallax={3} keepTop />
            <RevealImage src="/images/people/staff.jpg" alt="A smiling young professional in a shirt and tie" className="mt-10 aspect-[4/5] rounded-[24px]" sizes="(min-width: 1024px) 260px, 45vw" parallax={5} keepTop />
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
