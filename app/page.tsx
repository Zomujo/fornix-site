import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Wrench } from "lucide-react";
import { Icon } from "@/components/Icon";
import { AssetDemo } from "@/components/AssetDemo";
import { ClosingBand } from "@/components/ClosingBand";
import { ServiceMarquee } from "@/components/ServiceMarquee";
import { HomeHero } from "@/components/home/HomeHero";
import { LifecycleScroll } from "@/components/home/LifecycleScroll";
import { LifecycleExplorer } from "@/components/home/LifecycleExplorer";
import { AudienceSwitcher } from "@/components/home/AudienceSwitcher";
import { CountUp, FadeIn, Float, ParallaxBg, RevealImage, Spotlight, Stagger, StaggerItem } from "@/components/motion";
import { Button, Check, Eyebrow, Headline, SectionHead, cx } from "@/components/ui";
import { allServiceLinks, pillars, type PillarKey } from "@/lib/services";

const facts: [number | string, string][] = [
  [6, "stages of the equipment lifecycle, one partner"],
  [10, "integrated service lines"],
  ["Multi-vendor", "we service the brands you already own"],
  ["Accra-based", "engineers serving facilities nationwide"],
];

const categories = [
  ["Imaging & radiology", "Digital X-ray, ultrasound, CT, mammography, C-arms."],
  ["Theatre & critical care", "Anaesthesia machines, ventilators, OT tables and lights."],
  ["Laboratory & diagnostics", "Haematology, chemistry, immunoassay and POC testing."],
  ["Patient monitoring", "Multiparameter monitors, ECG, central stations."],
  ["Maternal & neonatal", "Incubators, warmers, CTG, phototherapy, delivery beds."],
  ["Hospital infrastructure", "Sterilisation, medical gases, power backup, furniture."],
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

      {/* ───────── Facts strip ───────── */}
      <section className="border-b border-line bg-card">
        <Stagger className="wrap grid grid-cols-2 lg:grid-cols-4">
          {facts.map(([n, l], i) => (
            <StaggerItem
              key={l}
              className={cx("flex flex-col gap-1.5 py-8 pr-6", i > 0 && "lg:border-l lg:border-line lg:pl-8", i % 2 === 1 && "border-l border-line pl-6 lg:pl-8")}
            >
              <span className="display text-[30px] leading-none font-bold text-green md:text-[40px]">
                {typeof n === "number" ? <CountUp to={n} /> : n}
              </span>
              <span className="text-[14px] leading-snug text-body">{l}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ───────── How we work (pinned scroll story on desktop) ───────── */}
      <section className="sec pb-0 md:pb-0">
        <div className="wrap">
          <SectionHead
            eyebrow="How we work"
            lead="One accountable partner for"
            accent="the whole life of your equipment."
            intro="Most equipment fails in the gaps between supplier, installer and repairer. We close them — from the first specification to the last spare part."
          />
          <div className="hidden lg:block">
            <LifecycleScroll />
          </div>
          <div className="pb-20 lg:hidden">
            <LifecycleExplorer />
          </div>
        </div>
      </section>

      {/* ───────── Services marquee ───────── */}
      <section className="border-y border-line bg-paper-2">
        <ServiceMarquee />
      </section>

      {/* ───────── Feature row: equipment ───────── */}
      <section className="sec">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <RevealImage
              src="/images/people/bedside.jpg"
              alt="A doctor showing a patient her results on a tablet beside a ward monitor"
              className="aspect-[4/3] rounded-[28px]"
              from="left"
            />
            <Float className="absolute -right-3 -bottom-8 sm:-right-8" delay={0.5}>
              <div className="w-[250px] rounded-2xl border border-line bg-card p-5 shadow-[0_24px_48px_-24px_rgba(12,27,36,.45)]">
                <div className="label flex justify-between text-[10px] text-muted">
                  <span>Asset lifecycle</span>
                  <span className="text-green">● Active</span>
                </div>
                <div className="display mt-2 text-[17px] font-semibold">Digital X-ray system</div>
                <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[13px]">
                  {["Specified & procured", "Installed & commissioned", "Staff trained"].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span className="inline-flex size-[18px] items-center justify-center rounded-full bg-green text-white">
                        <Check className="size-3" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Float>
          </div>
          <div className="flex flex-col gap-6">
            <Eyebrow>Equipment portfolio</Eyebrow>
            <Headline lead="From a single monitor to" accent="a fully equipped theatre." />
            <FadeIn>
              <p className="m-0 text-[18px] leading-relaxed text-body">
                Specification, supply, installation and commissioning of medical devices — from single units to complete
                departments — backed by training and warranty support.
              </p>
            </FadeIn>
            <Stagger as="ul" className="m-0 grid list-none gap-x-6 gap-y-3 p-0 sm:grid-cols-2">
              {categories.map(([t, d]) => (
                <StaggerItem as="li" key={t} className="flex flex-col border-t border-line pt-3">
                  <span className="text-[15px] font-semibold">{t}</span>
                  <span className="text-[13px] text-muted">{d}</span>
                </StaggerItem>
              ))}
            </Stagger>
            <FadeIn>
              <Button href="/services/medical-equipment" arrow>
                Browse equipment
              </Button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ───────── Feature row: uptime ───────── */}
      <section className="sec relative overflow-hidden bg-ink text-paper">
        <span className="absolute -top-40 -left-40 size-[420px] rounded-full bg-green/25 blur-3xl" aria-hidden />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <Eyebrow dark>Clinical engineering</Eyebrow>
            <Headline dark lead="Uptime is" accent="the product." />
            <FadeIn>
              <p className="m-0 text-[18px] leading-relaxed text-[#c2d0d5]">
                An idle scanner is a patient sent home. Our biomedical engineers keep your equipment calibrated, safe and in
                service — whoever supplied it.
              </p>
            </FadeIn>
            <Stagger className="grid grid-cols-2 gap-3">
              {[
                ["PPM", "Planned preventive maintenance schedules", "bg-gold text-ink"],
                ["CAL", "Calibration & electrical safety testing", "bg-sky text-ink"],
                ["FIX", "Breakdown repairs, on-site or in our workshop", "bg-coral text-white"],
                ["SPR", "Genuine spare parts & consumables stock", "bg-mint text-ink"],
              ].map(([code, t, bg]) => (
                <StaggerItem key={code}>
                  <Spotlight color="rgba(255,255,255,.35)" className={cx("flex min-h-[120px] flex-col justify-between gap-3 rounded-2xl p-5", bg)}>
                    <span className="label opacity-75">{code}</span>
                    <span className="text-[15px] leading-snug font-semibold">{t}</span>
                  </Spotlight>
                </StaggerItem>
              ))}
            </Stagger>
            <FadeIn className="flex flex-wrap gap-3">
              <Button href="/services/clinical-engineering#plans" variant="mint">
                See maintenance plans
              </Button>
              <Button href="/support" variant="outline-light">
                Report a fault
              </Button>
            </FadeIn>
          </div>
          <div className="relative">
            <RevealImage src="/images/people/lab.jpg" alt="A laboratory scientist checking a sample" className="aspect-[4/5] rounded-[28px] lg:aspect-[4/4.6]" from="right" />
            <Float className="absolute -bottom-6 left-6 sm:-left-8" delay={0.6}>
              <div className="flex items-center gap-3 rounded-2xl bg-green px-5 py-4 text-white shadow-xl">
                <Wrench size={22} className="text-mint" aria-hidden />
                <div>
                  <div className="label text-[10px] text-[#d2f2e4]">Multi-vendor</div>
                  <div className="display text-[16px] font-semibold">We service the brands you already own.</div>
                </div>
              </div>
            </Float>
          </div>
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
