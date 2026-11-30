"use client";

import { useEffect, useState } from "react";

/**
 * The Fornix mosaic, alive: a grid of geometric tiles that periodically
 * re-shuffle their shape and colour. Static when reduced motion is requested.
 */
const COLORS = ["#0c1b24", "#127a5e", "#7edfb6", "#ef6e4e", "#f0b23b", "#bee1f4", "#f3f2ed"];
const SHAPES = ["quarter-tl", "quarter-tr", "quarter-bl", "quarter-br", "disc", "half-t", "half-b", "half-l", "half-r", "block", "ring"] as const;
type Shape = (typeof SHAPES)[number];
type Tile = { shape: Shape; bg: string; fg: string };

const SEED: Tile[] = [
  { shape: "quarter-br", bg: "#7edfb6", fg: "#127a5e" },
  { shape: "disc", bg: "#f3f2ed", fg: "#f0b23b" },
  { shape: "block", bg: "#0c1b24", fg: "#0c1b24" },
  { shape: "half-t", bg: "#f3f2ed", fg: "#ef6e4e" },
  { shape: "quarter-tl", bg: "#0c1b24", fg: "#f3f2ed" },
  { shape: "ring", bg: "#f0b23b", fg: "#127a5e" },
  { shape: "half-l", bg: "#bee1f4", fg: "#0c1b24" },
  { shape: "quarter-tr", bg: "#127a5e", fg: "#7edfb6" },
  { shape: "quarter-bl", bg: "#f3f2ed", fg: "#ef6e4e" },
];

function pick<T>(a: readonly T[], not?: T) {
  let v: T;
  do v = a[Math.floor(Math.random() * a.length)];
  while (v === not && a.length > 1);
  return v;
}

function TileView({ t }: { t: Tile }) {
  const s = t.shape;
  let inner = null;
  if (s.startsWith("quarter")) {
    const pos = { "quarter-tl": "0% 0%", "quarter-tr": "100% 0%", "quarter-bl": "0% 100%", "quarter-br": "100% 100%" }[s as string];
    inner = <span className="absolute inset-0" style={{ background: `radial-gradient(circle at ${pos}, ${t.fg} 70.5%, transparent 71%)` }} />;
  } else if (s.startsWith("half")) {
    const pos = { "half-t": "50% 0%", "half-b": "50% 100%", "half-l": "0% 50%", "half-r": "100% 50%" }[s as string];
    inner = <span className="absolute inset-0" style={{ background: `radial-gradient(circle at ${pos}, ${t.fg} 44.6%, transparent 44.9%)` }} />;
  } else if (s === "disc") {
    inner = <span className="absolute inset-[12%] rounded-full" style={{ background: t.fg }} />;
  } else if (s === "ring") {
    inner = <span className="absolute inset-[30%] rounded-full" style={{ background: t.fg }} />;
  }
  return (
    <div className="relative aspect-square overflow-hidden transition-colors duration-700" style={{ background: t.bg }}>
      <div key={`${s}${t.fg}`} className="mosaic-pop absolute inset-0">
        {inner}
      </div>
    </div>
  );
}

export function LiveMosaic({ className }: { className?: string }) {
  const [tiles, setTiles] = useState(SEED);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setTiles((prev) => {
        const next = [...prev];
        const i = Math.floor(Math.random() * next.length);
        const bg = pick(COLORS, next[i].bg);
        next[i] = { shape: pick(SHAPES, next[i].shape), bg, fg: pick(COLORS.filter((c) => c !== bg)) };
        return next;
      });
    }, 1600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`grid grid-cols-3 overflow-hidden rounded-[28px] ${className ?? ""}`} aria-hidden>
      {tiles.map((t, i) => (
        <TileView key={i} t={t} />
      ))}
    </div>
  );
}
