"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Siren, X } from "lucide-react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { Button, cx } from "./ui";
import { site } from "@/lib/site";
import { allServiceLinks, pillars, type PillarKey } from "@/lib/services";

const dot: Record<string, string> = { mint: "bg-mint", gold: "bg-gold", coral: "bg-coral", sky: "bg-sky" };

const top = [
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function MegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {(Object.keys(pillars) as PillarKey[]).map((k) => (
        <div key={k} className="flex flex-col gap-1">
          <div className="mb-2 flex items-center gap-2.5">
            <span className={cx("size-2.5 rounded-full", dot[pillars[k].accent])} />
            <span className="label text-muted">{pillars[k].name}</span>
          </div>
          {allServiceLinks
            .filter((s) => s.pillar === k)
            .map((s) => (
              <Link
                key={s.slug}
                href={s.href}
                onClick={onNavigate}
                className="group flex items-start gap-3 rounded-xl p-2.5 -mx-2.5 hover:bg-paper"
              >
                <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-mint-tint text-green group-hover:bg-green group-hover:text-white">
                  <Icon name={s.icon} size={18} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[15px] font-semibold leading-snug">{s.name}</span>
                  <span className="text-[13px] leading-snug text-muted">{s.short}</span>
                </span>
              </Link>
            ))}
        </div>
      ))}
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
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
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

  return (
    <>
      <div className="bg-ink text-[#c9d6da]">
        <div className="wrap flex items-center justify-between gap-6 py-2">
          <span className="label hidden sm:inline">Accra, Ghana · Serving health facilities nationwide</span>
          <Link href="/support" className="label flex items-center gap-2 text-gold hover:text-paper">
            <Siren size={14} aria-hidden />
            Equipment down? Report a fault<span className="hidden sm:inline"> · {site.phone}</span>
          </Link>
        </div>
      </div>

      <motion.header
        animate={{ y: hidden && !mega && !mobile ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        ref={megaRef}
        className={cx(
          "sticky top-0 z-40 border-b bg-paper/90 backdrop-blur-md transition-shadow",
          scrolled ? "border-line shadow-[0_8px_30px_-18px_rgba(12,27,36,.35)]" : "border-transparent",
        )}
      >
        <div className="wrap flex items-center justify-between gap-8 py-3.5">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="mega"
              onClick={() => setMega((m) => !m)}
              className={cx(
                "flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors hover:text-green",
                servicesActive || mega ? "text-green" : "text-body",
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
                  "rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors hover:text-green",
                  pathname.startsWith(n.href) ? "text-green" : "text-body",
                )}
              >
                {n.label}
              </Link>
            ))}
            <Button href="/contact" className="ml-3">
              Request a quote
            </Button>
          </nav>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card lg:hidden"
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
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-card shadow-[0_30px_60px_-30px_rgba(12,27,36,.35)] lg:block"
          >
            <div className="wrap py-10">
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
