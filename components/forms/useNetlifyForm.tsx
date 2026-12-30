"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

/** Posts a form to Netlify Forms. Every field must also be declared in public/__forms.html. */
export function useNetlifyForm() {
  const [status, setStatus] = useState<Status>("idle");
  const busy = useRef(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const body = new URLSearchParams();
    new FormData(e.currentTarget).forEach((value, key) => {
      if (typeof value === "string") body.append(key, value);
    });
    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", { method: "POST", body, signal: AbortSignal.timeout(20_000) });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    } finally {
      busy.current = false;
    }
  }

  return { status, submit, reset: () => setStatus("idle") };
}

/** Hidden fields Netlify needs: which form this is, the email subject, and a spam trap. */
export function FormMeta({ name, subject }: { name: string; subject: string }) {
  return (
    <div className="hidden" aria-hidden>
      <input type="hidden" name="form-name" value={name} />
      <input type="hidden" name="subject" value={subject} />
      <input name="bot-field" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function FormError() {
  return (
    <p role="alert" className="m-0 rounded-2xl border border-[#b4452a]/40 bg-[#b4452a]/10 px-5 py-4 text-[15px] leading-relaxed sm:col-span-2">
      <strong>We couldn&apos;t confirm that was sent.</strong> Your details are still here, so you can try again. If it&apos;s urgent, call{" "}
      <a href={site.phoneHref} className="font-semibold underline">
        {site.phone}
      </a>{" "}
      or email{" "}
      <a href={`mailto:${site.email}`} className="font-semibold underline">
        {site.email}
      </a>
      .
    </p>
  );
}
