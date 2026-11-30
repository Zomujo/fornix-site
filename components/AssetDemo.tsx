"use client";

import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { cx } from "./ui";

type Status = "ok" | "ppm" | "down";
type Asset = { id: string; name: string; dept: string; status: Status; last: string; next: string; serial: string };

const INITIAL: Asset[] = [
  { id: "a1", name: "Ultrasound", dept: "Maternity", status: "ok", last: "12 Sep", next: "12 Dec", serial: "US-0412" },
  { id: "a2", name: "Ventilator", dept: "ICU 2", status: "ppm", last: "02 Jun", next: "in 5 days", serial: "VT-1180" },
  { id: "a3", name: "Autoclave", dept: "CSSD", status: "down", last: "21 Aug", next: "Ticket open", serial: "AC-0077" },
  { id: "a4", name: "Patient monitor", dept: "Ward B", status: "ok", last: "30 Oct", next: "30 Jan", serial: "PM-2231" },
  { id: "a5", name: "Digital X-ray", dept: "Radiology", status: "ok", last: "15 Oct", next: "15 Jan", serial: "DR-0009" },
];

const BADGE: Record<Status, [string, string]> = {
  ok: ["OK", "bg-mint-tint text-green"],
  ppm: ["PPM due", "bg-gold-tint text-[#8a5e0c]"],
  down: ["Ticket", "bg-coral-tint text-[#b4452a]"],
};

/** Clickable illustration of the Fornix asset app. All data is fictional and local. */
export function AssetDemo() {
  const [assets, setAssets] = useState(INITIAL);
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const sel = assets.find((a) => a.id === open);

  const count = (s: Status) => assets.filter((a) => a.status === s).length;

  function report(id: string) {
    setAssets((xs) => xs.map((a) => (a.id === id ? { ...a, status: "down", next: "Ticket open" } : a)));
    const a = assets.find((x) => x.id === id)!;
    setToast(`Ticket FX-${1000 + Math.floor(Math.random() * 8999)} raised for ${a.name} · ${a.dept}`);
    setOpen(null);
    setTimeout(() => setToast(null), 3200);
  }
  function fix(id: string) {
    setAssets((xs) => xs.map((a) => (a.id === id ? { ...a, status: "ok", last: "Today", next: "in 3 months" } : a)));
    setToast("Engineer closed the ticket — tested & logged.");
    setOpen(null);
    setTimeout(() => setToast(null), 3200);
  }

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div className="rounded-[40px] bg-ink p-3 shadow-[0_40px_80px_-40px_rgba(12,27,36,.7)]">
        <div className="relative h-[600px] overflow-hidden rounded-[30px] bg-sky-tint text-ink">
          <div className="flex items-center justify-between px-5 pt-5">
            <span className="display text-[15px] font-bold tracking-[0.1em]">FORNIX</span>
            <span className="label text-[10px] text-muted">Demo Hospital</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 px-4 text-center">
            {(
              [
                ["ok", "In service", "bg-green text-white"],
                ["ppm", "PPM due", "bg-gold"],
                ["down", "Down", "bg-coral text-white"],
              ] as const
            ).map(([s, l, c]) => (
              <div key={s} className={cx("rounded-2xl py-3 transition-colors", c)}>
                <div className="display text-[24px] font-bold tabular-nums">{count(s)}</div>
                <div className="text-[11px] font-medium">{l}</div>
              </div>
            ))}
          </div>
          <div className="label mt-5 mb-2 px-5 text-[10px] text-muted">Assets · tap one</div>
          <ul className="m-0 flex list-none flex-col gap-2 px-4 p-0">
            {assets.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => setOpen(a.id)}
                  className="flex w-full items-center justify-between rounded-2xl bg-card px-4 py-3.5 text-left text-[14px] font-medium transition-transform active:scale-[.98] hover:shadow-md"
                >
                  <span>
                    {a.name} <span className="text-muted">· {a.dept}</span>
                  </span>
                  <span className={cx("rounded-md px-2 py-0.5 text-[11px] font-semibold", BADGE[a.status][1])}>{BADGE[a.status][0]}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* detail sheet */}
          <div
            className={cx(
              "absolute inset-x-0 bottom-0 flex flex-col gap-4 rounded-t-[26px] bg-card p-5 shadow-[0_-20px_40px_-20px_rgba(12,27,36,.4)] transition-transform duration-300",
              sel ? "translate-y-0" : "translate-y-full",
            )}
            aria-hidden={!sel}
          >
            {sel && (
              <>
                <button type="button" onClick={() => setOpen(null)} className="label flex w-fit items-center gap-1 text-muted">
                  <ChevronLeft size={14} /> Back
                </button>
                <div>
                  <div className="display text-[22px] font-semibold">{sel.name}</div>
                  <div className="text-[13px] text-muted">
                    {sel.dept} · S/N {sel.serial}
                  </div>
                </div>
                <dl className="m-0 grid grid-cols-2 gap-2 text-[13px]">
                  <div className="rounded-xl bg-paper p-3">
                    <dt className="label text-[10px] text-muted">Last service</dt>
                    <dd className="m-0 mt-1 font-semibold">{sel.last}</dd>
                  </div>
                  <div className="rounded-xl bg-paper p-3">
                    <dt className="label text-[10px] text-muted">Next PPM</dt>
                    <dd className="m-0 mt-1 font-semibold">{sel.next}</dd>
                  </div>
                </dl>
                {sel.status === "down" ? (
                  <button type="button" onClick={() => fix(sel.id)} className="min-h-12 rounded-2xl bg-green text-[14px] font-semibold text-white">
                    Simulate: engineer fixes it
                  </button>
                ) : (
                  <button type="button" onClick={() => report(sel.id)} className="min-h-12 rounded-2xl bg-ink text-[14px] font-semibold text-paper">
                    Report a fault
                  </button>
                )}
              </>
            )}
          </div>

          {toast && (
            <div role="status" className="mosaic-fade absolute inset-x-4 top-4 rounded-2xl bg-ink px-4 py-3 text-[13px] text-paper shadow-lg">
              {toast}
            </div>
          )}
        </div>
      </div>
      <p className="label mt-4 text-center text-[10px] text-muted">Interactive demo · illustrative data</p>
    </div>
  );
}
