import { theme } from "@/theme";
import { asset } from "@/lib/catalog";

export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  if (theme.logo.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(theme.logo.image)} alt={theme.logo.text} className={`h-10 w-auto ${className}`} />;
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(theme.logo.mark)} alt="" width={34} height={34} className="h-8 w-8 md:h-9 md:w-9" />
      <span className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-cormorant)] text-[22px] font-semibold tracking-[0.32em] text-ivory md:text-2xl">{theme.logo.text}</span>
        {!compact && <span className="mt-1 text-[9px] tracking-[0.55em] text-gold">{theme.logo.tagline}</span>}
      </span>
    </span>
  );
}
