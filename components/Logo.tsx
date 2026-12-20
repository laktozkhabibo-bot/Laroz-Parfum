import { theme } from "@/theme";
import { asset } from "@/lib/catalog";

export function Logo({ className = "", compact = false, full = false, light = false }: { className?: string; compact?: boolean; full?: boolean; light?: boolean }) {
  if (full && theme.logo.full) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(theme.logo.full)} alt={theme.logo.text} width={140} height={140} className={`h-28 w-auto ${className}`} loading="lazy" />;
  }
  if (theme.logo.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(theme.logo.image)} alt={theme.logo.text} className={`h-10 w-auto ${className}`} />;
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(theme.logo.mark)} alt="" width={40} height={40} className="h-9 w-9 object-contain md:h-10 md:w-10" />
      <span className="flex flex-col leading-none">
        <span className={`font-[family-name:var(--font-cormorant)] text-[22px] font-semibold tracking-[0.32em] transition-colors duration-500 md:text-2xl ${light ? "text-white" : "text-fg"}`}>{theme.logo.text}</span>
        {!compact && <span className="mt-1 text-[9px] tracking-[0.55em] text-gold">{theme.logo.tagline}</span>}
      </span>
    </span>
  );
}
