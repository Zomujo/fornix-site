import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Siren } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Eyebrow, Headline } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to Fornix about equipment, maintenance, supplies, projects, financing or our digital products.",
};

export default function ContactPage() {
  const rows = [
    [Mail, "Email", site.email],
    [Siren, "Phone & faults", site.phone],
    [MapPin, "Office", site.address],
    [Clock, "Hours", site.hours],
  ] as const;
  return (
    <section className="relative overflow-hidden">
      <span className="absolute -bottom-40 -left-40 size-[480px] rounded-full bg-gold-tint" aria-hidden />
      <div className="wrap relative grid gap-12 pt-14 pb-24 md:pt-20 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-7">
          <Eyebrow>Contact</Eyebrow>
          <Headline as="h1" lead="Let's talk about" accent="what you need." />
          <p className="m-0 text-[18px] leading-relaxed text-body">An engineer or project lead — not a salesperson — replies within one working day.</p>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {rows.map(([I, t, v]) => (
              <li key={t} className="flex items-start gap-4 rounded-2xl bg-card p-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-mint-tint text-green">
                  <I size={19} aria-hidden />
                </span>
                <div>
                  <div className="label text-muted">{t}</div>
                  <div className="mt-1 text-[15px] font-medium">{v}</div>
                </div>
              </li>
            ))}
          </ul>
          <p className="m-0 text-[15px] text-body">
            Equipment down right now?{" "}
            <Link href="/support" className="font-semibold text-coral underline">
              Report a fault
            </Link>
          </p>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Suspense fallback={<div className="h-[560px] rounded-[28px] bg-card" />}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
