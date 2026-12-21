"use client";
import { m } from "motion/react";

// Page transition: a soft fade + short rise on client navigations only (expo-out easing, GPU-only properties).
// The very first page load is shown immediately (content is already in the HTML).
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const isClient = typeof window !== "undefined";
  const animate = isClient && !firstLoad;
  if (isClient) firstLoad = false;
  return (
    <m.div initial={animate ? { opacity: 0, y: 10 } : false} animate={{ opacity: 1, y: 0 }} transition={{ opacity: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }, y: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}>
      {children}
    </m.div>
  );
}
