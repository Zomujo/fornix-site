"use client";

import { motion } from "motion/react";
import { useEffect, type ReactNode } from "react";

// False until the first page has mounted, so the server HTML and first paint are fully visible.
const nav = { started: false };

/** Each route fades and rises in on navigation, but never on first load. */
export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => {
    nav.started = true;
  }, []);
  return (
    <motion.div initial={nav.started ? { opacity: 0, y: 14 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
