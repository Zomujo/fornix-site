"use client";

import type { ReactNode } from "react";
import { FadeIn, type Tag } from "./motion";

/** Rises and fades children in when they scroll into view. */
export function Reveal(props: { children: ReactNode; as?: Tag; delay?: number; className?: string }) {
  return <FadeIn {...props} />;
}
