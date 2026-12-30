"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button, cx } from "./ui";
import { allServiceLinks, pillars, type PillarKey } from "@/lib/services";

const pillarPhoto: Record<PillarKey, [string, string]> = {
  equip: ["/images/menu/equip.jpg", "A biomedical engineer testing a patient monitor"],
  supply: ["/images/menu/supply.jpg", "A logistics officer scanning medical supplies in a warehouse"],
  grow: ["/images/menu/grow.jpg", "A hospital director and consultant reviewing a report"],
};

const top = [
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function MegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {(Object.keys(pillars) as PillarKey[]).map((k) => {
        const [src, alt] = pillarPhoto[k];
        return (
          <div key={k} className="flex flex-col">
            <div className="mb-3 flex items-center gap-4">
              <div className="relative hidden aspect-[1188/1000] w-[120px] shrink-0 overflow-hidden rounded-xl md:block">
                <Image src={src} alt={alt} fill className="object-cover" sizes="240px" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="display text-[18px] font-semibold">{pillars[k].name}</span>
                <span className="text-[13px] leading-snug text-muted">{pillars[k].line}</span>
              </div>
            </div>
            <ul className="m-0 flex list-none flex-col border-t border-line p-0">
              {allServiceLinks
                .filter((s) => s.pillar === k)
                .map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link
                      href={s.href}
                      onClick={onNavigate}
                      className="group flex items-center justify-between gap-3 py-2.5 text-[15px] text-body transition-colors hover:text-green"
                    >
                      {s.name}
                      <ArrowRight size={15} className="shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  // Menus remember the path they were opened on, so navigating closes them.
  const [mobileAt, setMobileAt] = useState<string | null>(null);
  const [megaAt, setMegaAt] = useState<string | null>(null);
  const mobile = mobileAt === pathname;
  const mega = megaAt === pathname;
  const setMobile = (v: boolean | ((o: boolean) => boolean)) =>
    setMobileAt((typeof v === "function" ? v(mobile) : v) ? pathname : null);
  const setMega = (v: boolean | ((o: boolean) => boolean)) =>
    setMegaAt((typeof v === "function" ? v(mega) : v) ? pathname : null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setPastHero(y > window.innerHeight - 90);
      // Hide when scrolling down past the hero, reveal on any scroll up.
      setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaAt(null);
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaAt(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [mega]);

  const servicesActive = pathname.startsWith("/services");
  // On the home page the bar floats transparently over the hero until you scroll or open a menu.
  const home = pathname === "/";
  const clear = home && !pastHero && !mega && !mobile;

  return (
    <>
      {/* dims the page behind the open menu so headings don't compete with it */}
      <AnimatePresence>
        {mega && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 hidden bg-ink/60 lg:block"
          />
        )}
      </AnimatePresence>
      <motion.header
        animate={{ y: hidden && !mega && !mobile ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        ref={megaRef}
        className={cx(
          "top-0 z-40 border-b",
          // Menus open on a solid bar at once, with no see-through moment.
          !mega && !mobile && "transition-[background-color,border-color,box-shadow] duration-300",
          home ? "fixed inset-x-0" : "sticky",
          clear
            ? scrolled
              ? "border-white/10 bg-ink/70 backdrop-blur-md"
              : "border-white/15 bg-transparent"
            : mega || mobile
              ? "border-line bg-card"
              : cx("bg-paper/90 backdrop-blur-md", scrolled ? "border-line shadow-[0_8px_30px_-18px_rgba(12,27,36,.35)]" : "border-transparent"),
        )}
      >
        <div className="wrap flex items-center justify-between gap-8 py-3.5">
          <Logo inverted={clear} />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="mega"
              onClick={() => setMega((m) => !m)}
              className={cx(
                "flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors",
                clear ? "text-white/90 hover:text-white" : cx("hover:text-green", servicesActive || mega ? "text-green" : "text-body"),
              )}
            >
              What we do
              <ChevronDown size={16} className={cx("transition-transform", mega && "rotate-180")} aria-hidden />
            </button>
            {top.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname.startsWith(n.href) ? "page" : undefined}
                className={cx(
                  "rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors",
                  clear ? "text-white/90 hover:text-white" : cx("hover:text-green", pathname.startsWith(n.href) ? "text-green" : "text-body"),
                )}
              >
                {n.label}
              </Link>
            ))}
            <Button href="/contact" variant={clear ? "white" : "primary"} className="ml-3">
              Request a quote
            </Button>
          </nav>

          <button
            type="button"
            className={cx(
              "inline-flex size-11 items-center justify-center rounded-full border lg:hidden",
              clear ? "border-white/30 bg-white/10 text-white" : "border-line bg-card",
            )}
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => setMobile((o) => !o)}
          >
            {mobile ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
        {mega && (
          <motion.div
            id="mega"
            initial={{ clipPath: "inset(0px 0px 100% 0px)" }}
            animate={{ clipPath: "inset(0px 0px 0% 0px)" }}
            exit={{ clipPath: "inset(0px 0px 100% 0px)" }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-card lg:block"
          >
            <div className="wrap py-8">
              <MegaMenu onNavigate={() => setMega(false)} />
              <div className="mt-8 flex items-center justify-between rounded-2xl bg-paper px-6 py-4">
                <span className="text-[15px] text-body">
                  Not sure what you need? <strong className="text-ink">Tell us — an engineer will call you back within one working day.</strong>
                </span>
                <Link href="/services" onClick={() => setMega(false)} className="label text-green hover:underline">
                  All services overview →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>

        <AnimatePresence>
        {mobile && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-line bg-card lg:hidden"
          >
            <div className="wrap flex flex-col gap-6 py-6">
              <MegaMenu />
              <div className="flex flex-col border-t border-line pt-2">
                {top.map((n) => (
                  <Link key={n.href} href={n.href} className="display border-b border-line py-4 text-[20px] font-semibold">
                    {n.label}
                  </Link>
                ))}
              </div>
              <Button href="/contact">Request a quote</Button>
            </div>
          </motion.nav>
        )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
