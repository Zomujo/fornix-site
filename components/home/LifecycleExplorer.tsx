"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { Check, cx } from "../ui";

const STEPS = [
  { t: "Specify", d: "Needs assessment, site survey and technical specifications matched to your caseload and budget.", bullets: ["Needs assessment & site survey", "Technical specifications", "Matched to caseload & budget"], href: "/services/medical-equipment", c: "bg-gold" },
  { t: "Procure", d: "Sourcing from vetted manufacturers, import, clearing and regulatory paperwork handled end to end.", bullets: ["Supplier vetting", "Import, permits & clearing", "Regulatory paperwork"], href: "/services/supply-chain", c: "bg-coral" },
  { t: "Install", d: "Site preparation, installation, calibration and acceptance testing by trained engineers.", bullets: ["Site & power readiness", "Installation & calibration", "Acceptance testing & handover"], href: "/services/infrastructure", c: "bg-sky" },
  { t: "Train", d: "Hands-on user and first-line maintenance training for clinicians and in-house technicians.", bullets: ["Clinical user training", "First-line technician training", "Handover to your team"], href: "/services/consulting-training", c: "bg-mint" },
  { t: "Maintain", d: "Planned preventive maintenance, calibration, repairs and spare parts under one service contract.", bullets: ["Planned preventive maintenance", "Calibration & safety tests", "Breakdown repair & spare parts"], href: "/services/clinical-engineering", c: "bg-green" },
  { t: "Upgrade", d: "Asset tracking, end-of-life planning, trade-in and replacement before failure hits patients.", bullets: ["Asset tracking", "End-of-life planning", "Trade-in & decommissioning"], href: "/services/clinical-engineering", c: "bg-ink" },
];

export function LifecycleExplorer() {
  const [i, setI] = useState(4);
  const s = STEPS[i];

  function onKey(e: KeyboardEvent) {
    if (e.key === "ArrowRight") setI((x) => Math.min(STEPS.length - 1, x + 1));
    if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
  }

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Equipment lifecycle" onKeyDown={onKey} className="relative grid grid-cols-3 gap-2 sm:grid-cols-6">
        {STEPS.map((x, j) => (
          <button
            key={x.t}
            role="tab"
            id={`lc-${j}`}
            aria-selected={i === j}
            aria-controls="lc-panel"
            tabIndex={i === j ? 0 : -1}
            onClick={() => setI(j)}
            className={cx(
              "group flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-all",
              i === j ? "border-ink bg-card shadow-[0_16px_40px_-24px_rgba(12,27,36,.5)]" : "border-line bg-transparent hover:bg-card",
            )}
          >
            <span className="flex w-full items-center gap-2">
              <span className={cx("inline-flex size-8 items-center justify-center rounded-full text-sm font-bold", x.c, j >= 4 ? "text-white" : "text-ink")}>
                {j + 1}
              </span>
              <span className={cx("h-0.5 flex-1 rounded-full", j <= i ? "bg-green" : "bg-line")} aria-hidden />
            </span>
            <span className="display text-[17px] font-semibold">{x.t}</span>
          </button>
        ))}
      </div>
      <div id="lc-panel" role="tabpanel" aria-labelledby={`lc-${i}`} className="grid gap-6 rounded-[24px] bg-card p-7 md:grid-cols-[1.2fr_1fr] md:p-10">
        <div key={i} className="mosaic-fade flex flex-col gap-4">
          <span className="label text-green">Step {String(i + 1).padStart(2, "0")} of 06</span>
          <h3 className="display m-0 text-[30px] font-semibold md:text-[38px]">{s.t}</h3>
          <p className="m-0 text-[17px] leading-relaxed text-body">{s.d}</p>
          <Link href={s.href} className="label mt-2 text-green hover:underline">
            How we do it →
          </Link>
        </div>
        <ul key={`b${i}`} className="mosaic-fade m-0 flex list-none flex-col gap-3 self-center p-0">
          {s.bullets.map((b) => (
            <li key={b} className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3.5 text-[15px]">
              <Check className="shrink-0 text-green" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
