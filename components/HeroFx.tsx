"use client";
import { useEffect, useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";

/** Very light golden dust rising in the hero (canvas, paused when off-screen). */
export function GoldDust() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d")!;
    let w = 0, h = 0, raf = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const N = w < 600 ? 26 : 44;
    const ps = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + 0.4, s: Math.random() * 0.35 + 0.12, a: Math.random() * 0.5 + 0.2, p: Math.random() * Math.PI * 2 }));
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const q of ps) {
        q.y -= q.s;
        q.x += Math.sin(t / 1800 + q.p) * 0.18;
        if (q.y < -5) {
          q.y = h + 5;
          q.x = Math.random() * w;
        }
        const tw = 0.6 + 0.4 * Math.sin(t / 700 + q.p);
        ctx.beginPath();
        ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230,203,143,${q.a * tw})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(230,203,143,.8)";
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}

/** Parallax wrapper for the hero bottle: moves slower than the page. */
export function Parallax({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 140]);
  const s = useTransform(scrollY, [0, 800], [1, 0.94]);
  return (
    <m.div style={{ y, scale: s }} className={className}>
      {children}
    </m.div>
  );
}
