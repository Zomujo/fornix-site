"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Check, cx } from "../ui";
import { FormError, FormMeta, useNetlifyForm } from "./useNetlifyForm";

const TOPICS = ["Equipment", "Maintenance", "Lab & diagnostics", "Supplies & pharma", "Infrastructure project", "Financing / PPP", "Digital products", "Partnership", "Other"];

const FROM_SERVICE: Record<string, string> = {
  "medical-equipment": "Equipment",
  "clinical-engineering": "Maintenance",
  "diagnostics-laboratory": "Lab & diagnostics",
  "supply-chain": "Supplies & pharma",
  pharmaceuticals: "Supplies & pharma",
  infrastructure: "Infrastructure project",
  manufacturing: "Partnership",
  "financing-ppp": "Financing / PPP",
  "healthcare-operations": "Other",
  "consulting-training": "Other",
};

function Req() {
  return (
    <span className="text-[#b4452a]" aria-hidden>
      {" "}*
    </span>
  );
}

export function ContactForm() {
  const params = useSearchParams();
  const initial = params.get("topic") ?? FROM_SERVICE[params.get("service") ?? ""] ?? "Equipment";
  const plan = params.get("plan");
  const [topic, setTopic] = useState(TOPICS.includes(initial) ? initial : "Equipment");
  const { status, submit, reset } = useNetlifyForm();

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-[28px] bg-card p-8 md:p-10">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-mint">
          <Check className="size-7" />
        </span>
        <h3 className="display m-0 text-[28px] font-semibold">Thank you — we&apos;ve got it.</h3>
        <p className="m-0 text-[16px] leading-relaxed text-body">
          Your {topic.toLowerCase()} enquiry is with the right team. Expect a reply within one working day.
        </p>
        <button type="button" onClick={reset} className="label text-green hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-[28px] bg-card p-6 sm:grid-cols-2 md:p-10">
      <FormMeta name="contact" subject={`Website enquiry: ${topic}`} />
      <input type="hidden" name="topic" value={topic} />
      <input type="hidden" name="plan" value={topic === "Maintenance" ? (plan ?? "") : ""} />
      <fieldset className="m-0 border-0 p-0 sm:col-span-2">
        <legend className="mb-3 text-sm font-medium">I&apos;m interested in</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={cx(
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                topic === t ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-ink",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        {plan && topic === "Maintenance" && (
          <p className="m-0 mt-3 text-sm text-green">
            Plan selected: <strong className="capitalize">{plan}</strong>
          </p>
        )}
      </fieldset>
      <label className="flex flex-col gap-2 text-sm font-medium">
        <span>
          Full name
          <Req />
        </span>
        <input className="field" name="name" required autoComplete="name" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium">
        Organisation
        <input className="field" name="org" autoComplete="organization" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium">
        <span>
          Email
          <Req />
        </span>
        <input className="field" type="email" name="email" required autoComplete="email" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium">
        Phone
        <input className="field" type="tel" name="phone" autoComplete="tel" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium sm:col-span-2">
        Tell us about your need
        <textarea className="field" name="msg" rows={5} placeholder="Equipment, quantities, timelines, budget or tender reference…" />
      </label>
      {status === "error" && <FormError />}
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <span className="text-sm text-muted">Fields marked * are required. We never share your details.</span>
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-12 rounded-full bg-green px-7 text-[15px] font-semibold text-white hover:bg-green-dark disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
