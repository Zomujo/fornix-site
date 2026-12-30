"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { cx } from "./ui";

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** An anchor that gets a ring while it is the page's #hash. (CSS :target misses in-app link navigation.) */
export function HashTarget({ id, children }: { id: string; children: ReactNode }) {
  const on = useSyncExternalStore(subscribe, () => window.location.hash === `#${id}`, () => false);
  return (
    <div id={id} className={cx("scroll-mt-32 rounded-[22px] ring-green ring-offset-4 ring-offset-paper", on && "ring-2")}>
      {children}
    </div>
  );
}
