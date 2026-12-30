import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { ServiceRequest } from "@/components/forms/ServiceRequest";
import { Eyebrow, Headline, accents, cx } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Report a fault",
  description: "Equipment down? Log a fault or book a service visit with Fornix clinical engineering.",
};

const journey = [
  ["Report", "Log it by phone, WhatsApp or this form. We'll confirm we've got it and call you back."],
  ["Triage", "An engineer calls back and fixes what can be fixed remotely."],
  ["Dispatch", "The right engineer arrives with likely parts, within your plan's response time."],
  ["Close", "Performance-tested, signed off and logged to the asset's history."],
];

export default function SupportPage() {
  return (
    <section>
      <div className="bg-coral text-white">
        <div className="wrap flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
          <p className="display m-0 text-[22px] leading-snug font-semibold md:text-[26px]">Life-critical equipment down right now? Don&apos;t fill in a form.</p>
          <div className="flex flex-wrap gap-3">
            <a href={site.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-ink">
              <Phone size={18} aria-hidden /> Call {site.phone}
            </a>
          </div>
        </div>
      </div>
      <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col gap-7">
          <Eyebrow>Service request</Eyebrow>
          <Headline as="h1" lead="From fault to fixed —" accent="and you see every step." />
          <ol className="m-0 flex list-none flex-col gap-3 p-0">
            {journey.map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-2xl bg-card p-5">
                <span className={cx("display inline-flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold", accents[i].solid, accents[i].text)}>{i + 1}</span>
                <div>
                  <div className="display text-[18px] font-semibold">{t}</div>
                  <div className="text-[15px] text-body">{d}</div>
                </div>
              </li>
            ))}
          </ol>
          <p className="m-0 text-[15px] text-body">We service equipment from any supplier — not only what we sold you.</p>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ServiceRequest />
        </div>
      </div>
    </section>
  );
}
