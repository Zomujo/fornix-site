"use client";

import { useState } from "react";
import { Button, cx } from "./ui";

const DATA = {
  fac: {
    tab: "For facilities",
    h: "The right doctor, on the right shift — every time.",
    p: "Fornix Link connects private hospitals and clinics to a verified network of doctors for locum cover, specialist sessions and teleconsultations.",
    cta: "Register your facility",
    rows: [
      ["Locum — Paediatrics", "Sat 08:00–20:00 · 3 doctors matched", "Matched", "bg-mint-tint text-green"],
      ["Specialist session — Cardiology", "Weekly clinic · confirmed", "Booked", "bg-sky-tint text-ink"],
      ["Teleconsult — Dermatology", "Referral from OPD", "Today", "bg-gold-tint text-[#8a5e0c]"],
      ["Ultrasound — PPM due", "Linked to Fornix maintenance", "7 days", "bg-coral-tint text-[#b4452a]"],
    ],
  },
  doc: {
    tab: "For doctors",
    h: "Practise where you want, when you want.",
    p: "Find verified shifts and specialist sessions across private hospitals and clinics, get paid reliably, and build a practice on your own terms.",
    cta: "Join as a doctor",
    rows: [
      ["Night shift — Emergency", "Private hospital, Accra · verified facility", "Open", "bg-mint-tint text-green"],
      ["OPD session — General practice", "Polyclinic, Tema · Wed 09:00", "Applied", "bg-sky-tint text-ink"],
      ["Teleconsult requests", "2 new referrals", "New", "bg-gold-tint text-[#8a5e0c]"],
      ["Credentials", "MDC licence verified", "Verified", "bg-mint-tint text-green"],
    ],
  },
};

export function LinkAudience() {
  const [who, setWho] = useState<"fac" | "doc">("fac");
  const d = DATA[who];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col gap-6">
        <div role="tablist" aria-label="Audience" className="inline-flex w-fit rounded-full bg-[#132a36] p-1">
          {(["fac", "doc"] as const).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={who === k}
              onClick={() => setWho(k)}
              className={cx("min-h-10 rounded-full px-5 text-sm font-semibold transition-colors", who === k ? "bg-mint text-ink" : "text-[#c2d0d5] hover:text-paper")}
            >
              {DATA[k].tab}
            </button>
          ))}
        </div>
        <div key={who} className="mosaic-fade flex flex-col gap-5" role="tabpanel">
          <h3 className="display m-0 text-[30px] leading-tight font-semibold text-balance md:text-[40px]">{d.h}</h3>
          <p className="m-0 text-[17px] leading-relaxed text-[#c2d0d5]">{d.p}</p>
          <div className="flex flex-wrap gap-3">
            <Button href="https://fornixlink.com" variant="mint" arrow>
              {d.cta}
            </Button>
          </div>
        </div>
      </div>
      <div className="rounded-[24px] bg-paper p-5 text-ink">
        <div className="mb-4 flex items-center justify-between">
          <span className="display font-semibold">Fornix Link</span>
          <span className="label text-[10px] text-green">● {who === "fac" ? "Facility view" : "Doctor view"}</span>
        </div>
        <ul key={who} className="m-0 flex list-none flex-col gap-2.5 p-0">
          {d.rows.map(([t, s, b, c], i) => (
            <li key={t} className="mosaic-fade flex items-center justify-between gap-4 rounded-2xl bg-card p-4" style={{ animationDelay: `${i * 60}ms` }}>
              <div>
                <div className="text-[15px] font-semibold">{t}</div>
                <div className="text-[13px] text-muted">{s}</div>
              </div>
              <span className={cx("shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold", c)}>{b}</span>
            </li>
          ))}
        </ul>
        <p className="label m-0 mt-3 text-center text-[10px] text-muted">Illustrative interface</p>
      </div>
    </div>
  );
}
