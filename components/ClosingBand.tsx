import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "./motion";
import { Headline } from "./ui";
import { site } from "@/lib/site";

/** Site-wide closing call to action: two clear routes, side by side. */
export function ClosingBand({
  title = "Planning a new unit, or fighting old equipment?",
  body = "Tell us what you need. An engineer — not a salesperson — will call you back within one working day.",
}: {
  title?: string;
  body?: string;
  /** Kept for compatibility with existing callers; no longer shown. */
  image?: string;
  alt?: string;
}) {
  return (
    <section className="sec border-t border-line">
      <div className="wrap">
        <div className="mb-10 grid items-end gap-6 lg:mb-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Headline lead={title} />
          <FadeIn delay={150}>
            <p className="m-0 text-[18px] leading-relaxed text-body lg:pb-2">{body}</p>
          </FadeIn>
        </div>

        <FadeIn className="grid gap-4 md:grid-cols-2">
          {/* Route 1: new equipment / projects */}
          <Link
            href="/contact"
            className="group relative isolate flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[18px] bg-ink p-8 text-white md:min-h-[300px] md:p-10"
          >
            <span className="absolute inset-0 -z-10 bg-[radial-gradient(90%_120%_at_0%_100%,rgba(18,122,94,.65),transparent_70%)] transition-opacity duration-500 group-hover:opacity-100 md:opacity-80" aria-hidden />
            <span className="font-mono text-[12px] tracking-[0.16em] text-mint">PLANNING SOMETHING NEW?</span>
            <span className="flex items-end justify-between gap-6">
              <span className="text-[30px] leading-tight font-semibold md:text-[40px]">Request a quote</span>
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-1.5">
                <ArrowRight size={22} aria-hidden />
              </span>
            </span>
          </Link>

          {/* Route 2: equipment down */}
          <Link
            href="/support"
            className="group relative isolate flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[18px] border border-line bg-card p-8 transition-colors duration-500 hover:text-white md:min-h-[300px] md:p-10"
          >
            <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-y-100" aria-hidden />
            <span className="flex items-center gap-2.5 font-mono text-[12px] tracking-[0.16em] text-[#c44d2f] transition-colors group-hover:text-coral">
              <span className="size-2 rounded-full bg-coral" aria-hidden />
              EQUIPMENT DOWN?
            </span>
            <span className="flex items-end justify-between gap-6">
              <span className="flex flex-col gap-2">
                <span className="text-[30px] leading-tight font-semibold md:text-[40px]">Book a service visit</span>
                <span className="text-[15px] text-muted transition-colors group-hover:text-white/70">or call {site.phone}</span>
              </span>
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-all duration-300 group-hover:translate-x-1.5 group-hover:bg-white group-hover:text-ink">
                <ArrowRight size={22} aria-hidden />
              </span>
            </span>
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
