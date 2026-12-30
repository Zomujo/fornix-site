import Link from "next/link";

/** Fornix mark: an "F" and medical cross on a 5×5 pixel grid, with one green pixel. Takes the text colour. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg viewBox="0 0 5 5" width={size} height={size} aria-hidden className="shrink-0">
      <path fill="currentColor" d="M0 0H3V1H2V2H1V3H2V4H1V5H0ZM3 1H4V2H3ZM4 2H5V5H2V4H3V3H4Z" />
      <path fill="#16b982" d="M4 0H5V1H4Z" />
    </svg>
  );
}

/** Mark and wordmark in the proportions of the supplied logo (Space Grotesk Bold). Light on dark grounds. */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" aria-label="Fornix home" className={`flex items-center gap-[11px] no-underline ${inverted ? "text-paper" : "text-ink"}`}>
      <LogoMark size={32} />
      <span className="text-[25px] leading-none font-bold tracking-[0.05em]" style={{ fontFamily: "var(--font-logo)" }}>FORNIX</span>
    </Link>
  );
}
