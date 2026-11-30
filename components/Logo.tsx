import Image from "next/image";
import Link from "next/link";

/** Official Fornix "fL" mark (from the Fornix Labs / Fornix Next sites). */
export function LogoMark({ size = 36, inverted = false }: { size?: number; inverted?: boolean }) {
  const img = <Image src="/images/fornix-mark.png" alt="" width={size} height={size} aria-hidden priority unoptimized />;
  if (!inverted) return img;
  // On dark or coloured grounds, sit the mark on a light disc so the blue keeps its contrast.
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-paper"
      style={{ width: size + 8, height: size + 8 }}
      aria-hidden
    >
      {img}
    </span>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Fornix home"
      className={`flex items-center gap-3 no-underline ${inverted ? "text-paper" : "text-ink"}`}
    >
      <LogoMark size={inverted ? 34 : 38} inverted={inverted} />
      <span className="display text-[21px] font-bold tracking-[0.08em]">FORNIX</span>
    </Link>
  );
}
