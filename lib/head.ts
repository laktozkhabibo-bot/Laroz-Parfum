import { theme } from "@/theme";

export const themeCss = `:root{--c-ink:${theme.colors.ink};--c-ink-soft:${theme.colors.inkSoft};--c-ivory:${theme.colors.ivory};--c-ivory-soft:${theme.colors.ivorySoft};--c-gold:${theme.colors.gold};--c-gold-light:${theme.colors.goldLight};--c-gold-deep:${theme.colors.goldDeep};--c-rose:${theme.colors.rose};--c-muted:${theme.colors.muted};--radius:${theme.radius}}`;

/**
 * Runs before first paint, without waiting for React:
 *  - marks <html class="js"> so scroll-reveal styles apply only when JS works
 *  - reveals [data-reveal] elements as they scroll into view
 *  - fades product images in once loaded
 */
export const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');
document.addEventListener('load',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('img-fade'))t.setAttribute('data-loaded','')},true);
if(!('IntersectionObserver'in window)){d.classList.remove('js');return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute('data-in','');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:0.04});
function scan(){document.querySelectorAll('[data-reveal]:not([data-obs])').forEach(function(el){el.setAttribute('data-obs','');io.observe(el)});document.querySelectorAll('img.img-fade:not([data-loaded])').forEach(function(i){if(i.complete&&i.naturalWidth)i.setAttribute('data-loaded','')})}
var q=0;function sched(){if(!q){q=1;requestAnimationFrame(function(){q=0;scan()})}}
document.addEventListener('DOMContentLoaded',function(){scan();new MutationObserver(sched).observe(document.body,{childList:true,subtree:true})});
})();`;
