"use client";
import { m } from "motion/react";

// Page transition: short fade + slide on client navigations only.
// The very first page load is shown immediately (content is already in the HTML).
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const isClient = typeof window !== "undefined";
  const animate = isClient && !firstLoad;
  if (isClient) firstLoad = false;
  return (
    <m.div initial={animate ? { opacity: 0, y: 14 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 0.7, 0.2, 1] }}>
      {children}
    </m.div>
  );
}
