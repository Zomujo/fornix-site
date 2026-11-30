import { FadeIn, Float, RevealImage } from "./motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { GeoMosaic } from "./GeoMosaic";
import { Headline } from "./ui";

export function PageHero({
  crumb,
  lead,
  accent,
  intro,
  children,
  aside,
  image,
}: {
  crumb: string;
  lead: ReactNode;
  accent?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  /** Photo shown beside the headline: [src, alt]. */
  image?: [string, string];
}) {
  const side = image ? (
    <div className="relative mx-auto w-full max-w-[520px]">
      <RevealImage src={image[0]} alt={image[1]} priority className="aspect-[4/3.4] rounded-[28px]" sizes="(min-width: 1024px) 520px, 100vw" />
      <Float className="absolute -bottom-6 -left-6" delay={0.8}>
        <span className="block size-20 rounded-full bg-gold" aria-hidden />
      </Float>
      <Float className="absolute -top-5 -right-5" delay={1} distance={8}>
        <span className="block size-14 rounded-full bg-mint" aria-hidden />
      </Float>
    </div>
  ) : (
    (aside ?? <GeoMosaic pattern="corner" className="ml-auto hidden w-full max-w-[300px] lg:block" />)
  );
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="wrap relative grid items-center gap-12 pt-14 pb-20 md:pt-20 md:pb-24 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-6">
          <nav aria-label="Breadcrumb" className="label text-muted">
            <Link href="/" className="hover:text-green">
              Home
            </Link>
            <span className="mx-2 text-coral">/</span>
            <span className="text-green">{crumb}</span>
          </nav>
          <Headline as="h1" lead={lead} accent={accent} immediate />
          {intro && (
            <FadeIn delay={350}>
              <p className="m-0 max-w-[600px] text-[18px] leading-relaxed text-body">{intro}</p>
            </FadeIn>
          )}
          {children && <FadeIn delay={500} className="flex flex-col gap-6">{children}</FadeIn>}
        </div>
        {side}
      </div>
    </section>
  );
}
