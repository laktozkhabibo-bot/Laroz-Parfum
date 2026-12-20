"use client";
/**
 * "Fly to cart": clones the product image and animates it (transform + opacity only)
 * to the cart icon, then pulses the counter. Uses the Web Animations API — no layout thrash.
 */
export function flyToCart(from: HTMLElement | null) {
  const target = document.querySelector<HTMLElement>("[data-cart-icon]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pulse = () => {
    document.querySelectorAll<HTMLElement>("[data-cart-count]").forEach((el) => {
      el.classList.remove("pulse");
      void el.offsetWidth;
      el.classList.add("pulse");
    });
  };
  if (!from || !target || reduce) {
    pulse();
    return Promise.resolve();
  }
  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const size = Math.min(a.width, a.height, 220);
  const clone = document.createElement("div");
  const img = from.tagName === "IMG" ? (from as HTMLImageElement).currentSrc || (from as HTMLImageElement).src : from.querySelector("img")?.currentSrc;
  clone.style.cssText = `position:fixed;left:${a.left + a.width / 2 - size / 2}px;top:${a.top + a.height / 2 - size / 2}px;width:${size}px;height:${size}px;border-radius:24px;background:#f3ede3 url("${img}") center/cover;z-index:100;pointer-events:none;box-shadow:0 20px 50px -10px rgba(0,0,0,.6);will-change:transform,opacity`;
  document.body.appendChild(clone);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = clone.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1, borderRadius: "24px" },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.35 - 80}px) scale(.55) rotate(-8deg)`, opacity: 0.95, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.08)`, opacity: 0.4, borderRadius: "50%" },
    ],
    { duration: 720, easing: "cubic-bezier(.5,0,.2,1)" },
  );
  return anim.finished.then(() => {
    clone.remove();
    pulse();
  });
}
