"use client";

import { useEffect, useSyncExternalStore } from "react";
import { cx } from "./ui";

// Preview only: lets people compare font options. Do not merge.
const OPTIONS = [
  ["now", "Current"],
  ["a", "Option A"],
  ["b", "Option B"],
  ["c", "Option C"],
] as const;
const KEY = "fornix-font-option";
const EVENT = "fornix-font-change";
const valid = (v: string | null) => (OPTIONS.some(([k]) => k === v) ? v! : null);

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}
const read = () => valid(sessionStorage.getItem(KEY)) ?? valid(new URLSearchParams(location.search).get("font")) ?? "now";

export function FontSwitcher() {
  const current = useSyncExternalStore(subscribe, read, () => "now");
  useEffect(() => {
    document.documentElement.dataset.fonts = current;
  }, [current]);
  return (
    <div
      role="group"
      aria-label="Compare fonts"
      className="fixed bottom-16 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full bg-ink p-1.5 shadow-2xl ring-1 ring-white/25"
      style={{ fontFamily: "system-ui, sans-serif" }}
    >
      {OPTIONS.map(([k, label]) => (
        <button
          key={k}
          type="button"
          aria-pressed={current === k}
          onClick={() => {
            sessionStorage.setItem(KEY, k);
            window.dispatchEvent(new Event(EVENT));
          }}
          className={cx("min-h-10 cursor-pointer rounded-full px-3 text-[13px] font-semibold whitespace-nowrap", current === k ? "bg-mint text-ink" : "text-white hover:bg-white/15")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
