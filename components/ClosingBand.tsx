import { FadeIn, RevealImage, SplitText } from "./motion";
import { Button } from "./ui";

/** Site-wide closing call to action, with a real photo. */
export function ClosingBand({
  title = "Planning a new unit, or fighting old equipment?",
  body = "Tell us what you need. An engineer — not a salesperson — will call you back within one working day.",
  image = "/images/people/team-tall.jpg",
  alt = "A clinician showing a patient a scan on a laptop",
}: {
  title?: string;
  body?: string;
  image?: string;
  alt?: string;
}) {
  return (
    <section className="sec pt-0 md:pt-0">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[32px] bg-green text-white lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-center gap-5 p-8 md:p-14">
            <h2 className="display m-0 text-[32px] leading-[1.05] font-semibold text-balance md:text-[48px]">
              <SplitText text={title} />
            </h2>
            <FadeIn>
              <p className="m-0 max-w-[520px] text-[17px] leading-relaxed text-[#d2f2e4]">{body}</p>
            </FadeIn>
            <FadeIn delay={150} className="mt-2 flex flex-wrap gap-3">
              <Button href="/contact" variant="mint" arrow>
                Request a quote
              </Button>
              <Button href="/support" variant="outline-light">
                Book a service visit
              </Button>
            </FadeIn>
          </div>
          <div className="relative min-h-[280px] lg:min-h-[420px]">
            <RevealImage src={image} alt={alt} className="absolute inset-0" from="right" parallax={6} />
            <span className="absolute -bottom-10 -left-10 size-28 rounded-full bg-gold" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
