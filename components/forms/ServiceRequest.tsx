"use client";

import { useState, type FormEvent } from "react";
import { cx } from "@/components/ui";

const URG = [
  ["down", "Equipment down — critical", "as a priority"],
  ["degraded", "Working, but faulty", "today"],
  ["planned", "Planned service / PPM", "within one working day"],
] as const;

type Urgency = (typeof URG)[number][0];

export function ServiceRequest() {
  const [urgency, setUrgency] = useState<Urgency>("down");
  const [sent, setSent] = useState(false);
  const eta = URG.find((u) => u[0] === urgency)![2];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire to the service-ticket backend / email endpoint.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-[20px] bg-mint-tint p-8" role="status">
        <h3 className="display m-0 text-[26px] font-semibold">Request received.</h3>
        <p className="m-0 text-[16px] leading-relaxed text-body">
          We&apos;ll text you a ticket number. An engineer will call you back {eta}.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="min-h-11 rounded-full border-[1.5px] border-ink px-5 text-sm font-semibold hover:bg-ink hover:text-paper"
        >
          Log another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-[20px] border border-line bg-card p-6 sm:grid-cols-2 md:p-8">
      <label className="flex flex-col gap-2 text-sm font-medium">
        Facility name
        <input className="field" name="facility" required placeholder="e.g. Ridge Hospital" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium">
        Contact person & phone
        <input className="field" name="contact" required placeholder="Name, 0XX XXX XXXX" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium">
        Equipment type
        <select className="field" name="equipment">
          <option>Imaging (X-ray, ultrasound, C-arm)</option>
          <option>Theatre & ICU</option>
          <option>Patient monitoring</option>
          <option>Laboratory analyser</option>
          <option>Maternal & neonatal</option>
          <option>Sterilisation / infrastructure</option>
          <option>Other</option>
        </select>
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium">
        Make & model (if known)
        <input className="field" name="model" placeholder="Brand, model, serial no." />
      </label>
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0 sm:col-span-2">
        <legend className="mb-2 text-sm font-medium">How urgent is it?</legend>
        <div className="flex flex-wrap gap-2">
          {URG.map(([k, label], i) => (
            <button
              key={k}
              type="button"
              aria-pressed={urgency === k}
              onClick={() => setUrgency(k)}
              className={cx(
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                urgency === k
                  ? i === 0
                    ? "border-coral bg-coral text-white"
                    : "border-ink bg-ink text-paper"
                  : "border-line bg-paper hover:border-green",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-2 text-sm font-medium sm:col-span-2">
        What&apos;s happening?
        <textarea className="field" name="issue" rows={4} placeholder="Error codes, symptoms, when it started…" />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <span className="text-sm text-muted">We reply within one working day — sooner for critical faults.</span>
        <button
          type="submit"
          className="min-h-12 rounded-full bg-green px-6 text-[15px] font-semibold text-white hover:bg-green-dark"
        >
          Submit request
        </button>
      </div>
    </form>
  );
}
