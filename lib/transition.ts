"use client";
import { useLayoutEffect } from "react";

/**
 * Shared-element transition (card image → product page) using the
 * View Transitions API. Falls back to a normal navigation where unsupported.
 */
let pending: (() => void) | null = null;

export function navigateWithTransition(push: (href: string) => void, href: string, imgEl?: HTMLElement | null) {
  const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!doc.startViewTransition || reduce) {
    push(href);
    return;
  }
  if (imgEl) imgEl.style.viewTransitionName = "product-hero";
  doc.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          if (pending === done) pending = null;
          if (imgEl) imgEl.style.viewTransitionName = "";
          resolve();
        };
        pending = done;
        push(href);
        setTimeout(done, 1500); // safety net (slow network)
      }),
  );
}

/** Call in the destination page so the transition snapshots the new DOM. */
export function useTransitionReady() {
  useLayoutEffect(() => {
    if (pending) {
      const p = pending;
      pending = null;
      // rendering is paused during the transition's update phase → no rAF here
      setTimeout(p, 0);
    }
  }, []);
}
