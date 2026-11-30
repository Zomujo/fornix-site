"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "../Icon";
import { cx } from "../ui";
import { linkFor } from "@/lib/services";

const AUD = [
  {
    k: "public",
    label: "Public hospital",
    title: "Tender-ready supply, and service that lasts the contract.",
    body: "Tender-ready supply, installation and multi-year service contracts — with every intervention recorded against the asset.",
    picks: ["medical-equipment", "clinical-engineering", "infrastructure", "supply-chain"],
  },
  {
    k: "private",
    label: "Private hospital or clinic",
    title: "Equipment, financing and service plans that protect revenue.",
    body: "Equipment specified to your caseload, acquisition options that don't wait for a capital budget, and Fornix Link to fill gaps in your rota.",
    picks: ["medical-equipment", "financing-ppp", "clinical-engineering", "digital-health"],
  },
  {
    k: "lab",
    label: "Lab or diagnostic centre",
    title: "Analysers, reagent supply and turnkey set-ups.",
    body: "Analysers on purchase or reagent-rental terms, the reliable reagent supply that keeps results flowing, and turnkey lab and imaging set-ups.",
    picks: ["diagnostics-laboratory", "pharmaceuticals", "financing-ppp", "clinical-engineering"],
  },
  {
    k: "ngo",
    label: "NGO or development partner",
    title: "Programme procurement, implementation support and M&E.",
    body: "Compliant sourcing, last-mile distribution, installation and training — with the monitoring and evaluation your programme needs.",
    picks: ["supply-chain", "consulting-training", "medical-equipment", "pharmaceuticals"],
  },
  {
    k: "gov",
    label: "Government or agency",
    title: "Infrastructure, managed equipment services and concessions.",
    body: "Turnkey facilities, managed equipment services and PPP structures — designed, equipped, financed and maintained by one accountable partner.",
    picks: ["infrastructure", "financing-ppp", "consulting-training", "manufacturing"],
  },
];

export function AudienceSwitcher() {
  const [i, setI] = useState(0);
  const a = AUD[i];

  function onKey(e: KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") setI((x) => (x + 1) % AUD.length);
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") setI((x) => (x - 1 + AUD.length) % AUD.length);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <div role="tablist" aria-label="I run a…" aria-orientation="vertical" onKeyDown={onKey} className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {AUD.map((x, j) => (
          <button
            key={x.k}
            role="tab"
            id={`aud-${x.k}`}
            aria-selected={i === j}
            aria-controls="aud-panel"
            tabIndex={i === j ? 0 : -1}
            onClick={() => setI(j)}
            className={cx(
              "display shrink-0 rounded-2xl px-5 py-4 text-left text-[17px] font-semibold transition-colors lg:text-[19px]",
              i === j ? "bg-ink text-paper" : "bg-card text-body hover:text-ink",
            )}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div id="aud-panel" role="tabpanel" aria-labelledby={`aud-${a.k}`} className="rounded-[24px] bg-card p-7 md:p-10">
        <div key={a.k} className="mosaic-fade flex flex-col gap-6">
          <h3 className="display m-0 text-[28px] leading-tight font-semibold text-balance md:text-[36px]">{a.title}</h3>
          <p className="m-0 max-w-[640px] text-[17px] leading-relaxed text-body">{a.body}</p>
          <div className="label text-muted">Where we&apos;d start</div>
          <div className="grid gap-3 sm:grid-cols-2">
            {a.picks.map((slug) => {
              const s = linkFor(slug)!;
              return (
                <Link key={slug} href={s.href} className="group flex items-center gap-3.5 rounded-2xl border border-line p-4 transition-colors hover:border-green">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-mint-tint text-green">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span className="flex-1 text-[15px] leading-snug font-semibold">{s.name}</span>
                  <ArrowUpRight size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green" aria-hidden />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
