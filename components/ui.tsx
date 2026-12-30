import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { SplitText, DrawRule, FadeIn } from "./motion";

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");
export { cx };

/** Accent cycle used for numbered steps and tiles, as in the proposal. */
export const accents = [
  { solid: "bg-gold", tint: "bg-gold-tint", text: "text-ink" },
  { solid: "bg-coral", tint: "bg-coral-tint", text: "text-white" },
  { solid: "bg-sky", tint: "bg-sky-tint", text: "text-ink" },
  { solid: "bg-mint", tint: "bg-mint-tint", text: "text-ink" },
] as const;

type Variant = "primary" | "outline" | "mint" | "outline-light" | "ink" | "white";

const variants: Record<Variant, string> = {
  primary: "bg-green text-white hover:bg-green-dark",
  outline: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-paper",
  mint: "bg-mint text-ink hover:bg-[#a6ebcd]",
  "outline-light": "border border-white/50 bg-white/10 text-white hover:bg-white/20",
  ink: "bg-ink text-paper hover:bg-ink-2",
  white: "bg-white text-ink hover:bg-mint",
};

export function Button({
  variant = "primary",
  arrow,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link
      className={cx(
        "inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-colors",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
      {arrow && <ArrowRight size={18} aria-hidden />}
    </Link>
  );
}

/** Mono eyebrow with a short coral rule, like the proposal's section labels. */
export function Eyebrow({
  children,
  dark,
  rule = true,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  rule?: boolean;
  className?: string;
}) {
  return (
    <span className={cx("label flex items-center gap-3", dark ? "text-mint" : "text-green", className)}>
      {rule && <DrawRule />}
      {children}
    </span>
  );
}

/** Two-tone headline: first line ink, second line Fornix green. Words rise in on scroll. */
export function Headline({
  as: Tag = "h2",
  lead,
  accent,
  dark,
  className,
  immediate,
}: {
  as?: "h1" | "h2";
  lead: ReactNode;
  accent?: ReactNode;
  dark?: boolean;
  className?: string;
  immediate?: boolean;
}) {
  const size =
    Tag === "h1"
      ? "text-[44px] leading-[1.02] md:text-[72px]"
      : "text-[34px] leading-[1.06] md:text-[52px]";
  // Page titles are above the fold: show them straight away.
  const now = immediate ?? Tag === "h1";
  const leadWords = typeof lead === "string" ? lead.split(" ").length : 0;
  return (
    <Tag className={cx("display m-0 font-medium text-balance", size, className)}>
      {typeof lead === "string" ? <SplitText text={lead} immediate={now} /> : lead}
      {accent && (
        <>
          {" "}
          <span className={cx("font-semibold", dark ? "text-mint" : "text-green")}>
            {typeof accent === "string" ? <SplitText text={accent} offset={leadWords} immediate={now} /> : accent}
          </span>
        </>
      )}
    </Tag>
  );
}

export function SectionHead({
  eyebrow,
  lead,
  accent,
  intro,
  dark,
  action,
}: {
  eyebrow: ReactNode;
  lead: ReactNode;
  accent?: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-14">
      <div className="flex max-w-[760px] flex-col gap-4">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <Headline lead={lead} accent={accent} dark={dark} />
      </div>
      {intro && (
        <FadeIn delay={200}>
          <p className={cx("m-0 max-w-[420px] text-[17px] leading-relaxed", dark ? "text-[#c2d0d5]" : "text-body")}>
            {intro}
          </p>
        </FadeIn>
      )}
      {action}
    </div>
  );
}

export function PhotoSlot({
  label,
  dark,
  className,
}: {
  label: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cx("flex items-end p-4", dark ? "photo-slot-dark" : "photo-slot", className)}
    >
      <span
        className={cx(
          "label rounded-md px-2.5 py-1.5 text-[10px]",
          dark ? "bg-ink text-[#a9b9bf]" : "bg-paper text-muted",
        )}
      >
        [{label}]
      </span>
    </div>
  );
}

export function NumberDot({ n, i = 0, className }: { n: ReactNode; i?: number; className?: string }) {
  const a = accents[i % accents.length];
  return (
    <span
      className={cx(
        "display inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold",
        a.solid,
        a.text,
        className,
      )}
    >
      {n}
    </span>
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}
