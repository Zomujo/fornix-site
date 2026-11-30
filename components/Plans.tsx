"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, cx } from "@/components/ui";

const PLANS = [
  {
    n: "Plan 01",
    t: "Essential",
    d: "Preventive care for lower-risk equipment.",
    items: [["Scheduled PPM visits", true], ["Calibration & safety test", true], ["Digital service records", true], ["Repairs billed per call-out", false]],
    cta: "Choose Essential",
  },
  {
    n: "Plan 02",
    t: "Comprehensive",
    d: "Full cover for critical and high-value equipment.",
    items: [["Everything in Essential", true], ["Unlimited breakdown call-outs", true], ["Labour & listed parts included", true], ["Guaranteed response time", true]],
    cta: "Choose Comprehensive",
    featured: true,
  },
  {
    n: "Plan 03",
    t: "Managed",
    d: "We become your clinical engineering department.",
    items: [["Everything in Comprehensive", true], ["Resident engineer option", true], ["Asset inventory & replacement plan", true], ["Uptime reporting to management", true]],
    cta: "Talk to us",
  },
] as const;

export function Plans() {
  const [scope, setScope] = useState<"device" | "facility">("device");
  const unit = scope === "device" ? "per device / year" : "per facility / year";

  return (
    <>
      <div role="group" aria-label="Plan scope" className="mb-8 inline-flex rounded-full border border-line bg-card p-1">
        {(
          [
            ["device", "Per device"],
            ["facility", "Whole facility"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            aria-pressed={scope === k}
            onClick={() => setScope(k)}
            className={cx(
              "min-h-10 rounded-full px-5 text-sm font-semibold transition-colors",
              scope === k ? "bg-ink text-paper" : "text-body hover:text-green",
            )}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {PLANS.map((p, i) => {
          const f = "featured" in p && p.featured;
          return (
            <div
              key={p.t}
              className={cx(
                "relative flex flex-col gap-5 rounded-[24px] p-7",
                f ? "bg-ink text-paper lg:-my-3 lg:py-10" : "border border-line bg-card",
              )}
            >
              {f && <span className="label absolute top-6 right-6 rounded-full bg-gold px-3 py-1 text-ink">Most chosen</span>}
              <div>
                <span className={cx("label", f ? "text-mint" : "text-green")}>{p.n}</span>
                <h3 className="display m-0 mt-1 text-[28px] font-semibold">{p.t}</h3>
                <p className={cx("m-0 mt-1 text-[15px]", f ? "text-[#c2d0d5]" : "text-body")}>{p.d}</p>
              </div>
              <div className={cx("border-y py-4", f ? "border-[#23404d]" : "border-line")}>
                <div className="display text-[24px] font-semibold">{i === 2 ? "Custom" : "Quoted"}</div>
                <div className={cx("text-[13px]", f ? "text-[#a9b9bf]" : "text-muted")}>{i === 2 ? "tailored contract" : unit}</div>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px]">
                {p.items.map(([t, on]) => (
                  <li key={t} className={cx("flex items-center gap-3", !on && "opacity-60")}>
                    {on ? <Check className={f ? "text-mint" : "text-green"} /> : <span className="w-[18px] text-center">–</span>}
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?topic=Maintenance&plan=${p.t.toLowerCase()}`}
                className={cx(
                  "mt-auto inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold transition-colors",
                  f ? "bg-mint text-ink hover:bg-[#a6ebcd]" : "border-[1.5px] border-ink hover:bg-ink hover:text-paper",
                )}
              >
                {p.cta}
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
