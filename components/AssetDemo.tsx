"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft } from "lucide-react";
import { EASE } from "./motion";
import { cx } from "./ui";

type Status = "ok" | "ppm" | "down";
type Asset = { id: string; name: string; dept: string; status: Status; last: string; next: string; serial: string; ticket?: string };

const INITIAL: Asset[] = [
  { id: "a1", name: "Ultrasound", dept: "Maternity", status: "ok", last: "12 Sep", next: "12 Dec", serial: "US-0412" },
  { id: "a2", name: "Ventilator", dept: "ICU 2", status: "ppm", last: "02 Jun", next: "in 5 days", serial: "VT-1180" },
  { id: "a3", name: "Autoclave", dept: "CSSD", status: "down", last: "21 Aug", next: "Ticket open", serial: "AC-0077", ticket: "FX-3107" },
  { id: "a4", name: "Patient monitor", dept: "Ward B", status: "ok", last: "30 Oct", next: "30 Jan", serial: "PM-2231" },
  { id: "a5", name: "Digital X-ray", dept: "Radiology", status: "ok", last: "15 Oct", next: "15 Jan", serial: "DR-0009" },
];

const BADGE: Record<Status, [string, string]> = {
  ok: ["OK", "bg-mint-tint text-green"],
  ppm: ["PPM due", "bg-gold-tint text-[#8a5e0c]"],
  down: ["Ticket", "bg-coral-tint text-[#b4452a]"],
};

/** What the register last did, shown in the bar under the table. */
type Activity = { kind: "idle" | "raised" | "closed"; title: string; detail: string };

const IDLE: Activity = { kind: "idle", title: "Live ticket log", detail: "Report a fault on any machine to raise a ticket." };

function useAssetDemo() {
  const [assets, setAssets] = useState(INITIAL);
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [activity, setActivity] = useState<Activity>(IDLE);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const sel = assets.find((a) => a.id === open) ?? null;
  const count = (s: Status) => assets.filter((a) => a.status === s).length;

  function show(id: string | null) {
    setOpen(id);
    setTouched(true);
  }
  function flash(text: string) {
    clearTimeout(timer.current);
    setToast(text);
    timer.current = setTimeout(() => setToast(null), 3200);
  }
  function report(id: string) {
    const a = assets.find((x) => x.id === id)!;
    const ticket = `FX-${1000 + Math.floor(Math.random() * 8999)}`;
    setAssets((xs) => xs.map((x) => (x.id === id ? { ...x, status: "down", next: "Ticket open", ticket } : x)));
    flash(`Ticket ${ticket} raised for ${a.name} · ${a.dept}`);
    setActivity({ kind: "raised", title: `Ticket ${ticket} raised · ${a.name}, ${a.dept}`, detail: "Fornix engineering notified. Click “Send engineer” to dispatch." });
    setOpen(null);
    setTouched(true);
  }
  function fix(id: string) {
    const a = assets.find((x) => x.id === id)!;
    setAssets((xs) => xs.map((x) => (x.id === id ? { ...x, status: "ok", last: "Today", next: "in 3 months", ticket: undefined } : x)));
    flash("Engineer closed the ticket — tested & logged.");
    setActivity({ kind: "closed", title: `Ticket ${a.ticket} closed · ${a.name}, ${a.dept}`, detail: "Engineer on site: repaired, safety-tested and logged to the asset." });
    setOpen(null);
    setTouched(true);
  }
  return { assets, sel, show, toast, count, report, fix, touched, activity };
}

/** Clickable illustration of the Fornix asset app (phone). All data is fictional and local. */
export function AssetDemo({ variant = "phone" }: { variant?: "phone" | "laptop" }) {
  const d = useAssetDemo();
  if (variant === "laptop") return <LaptopDemo d={d} />;
  const { assets, sel, toast, count, report, fix } = d;
  const setOpen = d.show;

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div className="rounded-[40px] bg-ink p-3 shadow-[0_40px_80px_-40px_rgba(12,27,36,.7)]">
        <div className="relative h-[600px] overflow-hidden rounded-[30px] supports-[overflow:clip]:overflow-clip bg-[#F7F8F6] text-ink">
          <div className="flex items-center justify-between px-5 pt-5">
            <span className="font-logo text-[15px] font-bold tracking-[0.1em]">FORNIX</span>
            <span className="label text-[10px] text-muted">Demo Hospital</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 px-4 text-center">
            {(
              [
                ["ok", "In service", "text-green"],
                ["ppm", "PPM due", "text-[#b07a12]"],
                ["down", "Down", "text-[#c44d2f]"],
              ] as const
            ).map(([s, l, c]) => (
              <div key={s} className="rounded-xl border border-line bg-card py-3">
                <div className={cx("text-[24px] leading-none font-semibold tabular-nums transition-colors", c)}>{count(s)}</div>
                <div className="mt-1 text-[11px] font-medium text-muted">{l}</div>
              </div>
            ))}
          </div>
          <div className={cx("label mt-5 mb-2 flex items-center gap-2 px-5 text-[10px]", d.touched ? "text-muted" : "text-green")}>
            {!d.touched && <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-green" /></span>}
            {d.touched ? "Equipment" : "Tap a machine to try it"}
          </div>
          <ul className="m-0 flex list-none flex-col gap-2 px-4 p-0">
            {assets.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => setOpen(a.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-line bg-card px-4 py-3.5 text-left text-[14px] font-medium transition-transform active:scale-[.98] hover:border-green"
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
                    Send engineer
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

/* ───────────────── Laptop: an asset-register dashboard ───────────────── */

const KPI: [Status, string, string][] = [
  ["ok", "In service", "text-green"],
  ["ppm", "PPM due", "text-[#b07a12]"],
  ["down", "Down", "text-[#c44d2f]"],
];

function LaptopDemo({ d }: { d: ReturnType<typeof useAssetDemo> }) {
  const { assets, sel, count, report, fix, show, touched, activity } = d;
  return (
    <div className="relative mx-auto w-full max-w-[1040px]">
      {/* screen */}
      <div className="rounded-t-[22px] bg-ink p-3 pb-4 shadow-[0_50px_90px_-50px_rgba(12,27,36,.75)]">
        <div className="relative overflow-hidden rounded-[10px] supports-[overflow:clip]:overflow-clip bg-[#F7F8F6] text-ink">
          {/* app bar */}
          <div className="flex items-center justify-between border-b border-line bg-card px-6 py-3.5">
            <div className="flex items-center gap-5">
              <span className="text-[14px] font-bold tracking-[0.12em]">FORNIX</span>
              <span className="text-[13px] font-medium text-muted">Asset register</span>
            </div>
            <span className="label text-[10px] text-muted">Demo Hospital · Accra</span>
          </div>

          <div className="flex flex-col gap-5 p-6">
            <div className="grid grid-cols-3 gap-4">
              {KPI.map(([s, l, c]) => (
                <div key={s} className="rounded-xl border border-line bg-card px-5 py-4">
                  <div className="label text-[10px] text-muted">{l}</div>
                  <div className={cx("mt-1 text-[30px] leading-none font-semibold tabular-nums transition-colors", c)}>{count(s)}</div>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-line bg-card">
              <div className="grid grid-cols-[1.4fr_1fr_.9fr_.9fr_.8fr_1.05fr] gap-3 border-b border-line px-5 py-2.5 text-[11px] font-semibold tracking-wide text-muted uppercase">
                <span>Device</span>
                <span>Department</span>
                <span>Last service</span>
                <span>Next PPM</span>
                <span>Status</span>
                <span className="text-right">Action</span>
              </div>
              {assets.map((a, i) => (
                <div
                  key={a.id}
                  className={cx(
                    "grid grid-cols-[1.4fr_1fr_.9fr_.9fr_.8fr_1.05fr] items-center gap-3 px-5 py-3 text-[13px] transition-colors",
                    i > 0 && "border-t border-line",
                    sel?.id === a.id ? "bg-mint-tint" : "hover:bg-paper",
                  )}
                >
                  <button type="button" onClick={() => show(a.id)} className="text-left font-semibold hover:text-green">
                    {a.name}
                    <span className="block text-[11px] font-normal text-muted">S/N {a.serial}</span>
                  </button>
                  <span>{a.dept}</span>
                  <span className="tabular-nums">{a.last}</span>
                  <span className="tabular-nums">{a.next}</span>
                  <span>
                    <span className={cx("rounded-md px-2 py-0.5 text-[11px] font-semibold", BADGE[a.status][1])}>{BADGE[a.status][0]}</span>
                  </span>
                  <span className="relative flex justify-end">
                    {a.status === "down" ? (
                      <button type="button" onClick={() => fix(a.id)} className="rounded-md bg-green px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-green-dark">
                        Send engineer
                      </button>
                    ) : (
                      <button type="button" onClick={() => report(a.id)} className="relative rounded-md border border-ink/70 px-3 py-1.5 text-[12px] font-semibold hover:bg-ink hover:text-white">
                        Report fault
                        {!touched && i === 0 && <span className="pointer-events-none absolute inset-0 animate-ping rounded-md border-2 border-green" aria-hidden />}
                      </button>
                    )}
                  </span>
                </div>
              ))}
              {/* ticket feedback, always in the layout so nothing jumps */}
              <div
                role="status"
                className={cx(
                  "flex min-h-[52px] items-center gap-3 border-t border-line px-5 py-2.5 text-[13px] transition-colors",
                  activity.kind === "raised" ? "bg-coral-tint" : activity.kind === "closed" ? "bg-mint-tint" : "bg-paper",
                )}
              >
                <span className={cx("size-2 shrink-0 rounded-full", activity.kind === "raised" ? "bg-coral" : activity.kind === "closed" ? "bg-green" : "bg-muted/50")} aria-hidden />
                <span className="font-semibold">{activity.title}</span>
                <span className="text-body">{activity.detail}</span>
              </div>
            </div>
          </div>

          {/* Detail drawer: only in the page while open. A hidden off-screen drawer widened this panel and let the table slide sideways. */}
          <AnimatePresence>
            {sel && (
              <motion.div
                key="drawer"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.3, ease: EASE }}
                className="absolute inset-y-0 right-0 flex w-[38%] flex-col gap-4 border-l border-line bg-card p-6 shadow-[-20px_0_40px_-30px_rgba(12,27,36,.5)]"
              >
                <button type="button" onClick={() => show(null)} className="label flex w-fit items-center gap-1 text-[10px] text-muted">
                  <ChevronLeft size={14} /> Close
                </button>
                <div>
                  <div className="text-[22px] font-semibold">{sel.name}</div>
                  <div className="text-[13px] text-muted">
                    {sel.dept} · S/N {sel.serial}
                  </div>
                </div>
                <dl className="m-0 grid grid-cols-2 gap-2 text-[13px]">
                  <div className="rounded-lg bg-paper p-3">
                    <dt className="label text-[10px] text-muted">Last service</dt>
                    <dd className="m-0 mt-1 font-semibold">{sel.last}</dd>
                  </div>
                  <div className="rounded-lg bg-paper p-3">
                    <dt className="label text-[10px] text-muted">{sel.ticket ? "Open ticket" : "Next PPM"}</dt>
                    <dd className="m-0 mt-1 font-semibold">{sel.ticket ?? sel.next}</dd>
                  </div>
                </dl>
                <div className="mt-auto">
                  {sel.status === "down" ? (
                    <button type="button" onClick={() => fix(sel.id)} className="min-h-11 w-full rounded-lg bg-green text-[13px] font-semibold text-white">
                      Send engineer
                    </button>
                  ) : (
                    <button type="button" onClick={() => report(sel.id)} className="min-h-11 w-full rounded-lg bg-ink text-[13px] font-semibold text-white">
                      Report fault
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {/* base */}
      <div className="relative mx-[-4%] h-4 rounded-b-[18px] bg-gradient-to-b from-[#cfd3d1] to-[#b5bab8]">
        <div className="absolute top-0 left-1/2 h-1.5 w-[14%] -translate-x-1/2 rounded-b-lg bg-[#a3a9a7]" />
      </div>
      <p className="label mt-5 text-center text-[10px] text-muted">Interactive demo · illustrative data</p>
    </div>
  );
}
