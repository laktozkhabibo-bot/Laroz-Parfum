import Link from "next/link";
import { IconChevron } from "./Icons";

export function SectionHeader({ title, sub, href, cta }: { title: string; sub?: string; href?: string; cta?: string }) {
  return (
    <div data-reveal className="mb-7 flex items-end justify-between gap-4 md:mb-10">
      <div>
        <span className="mb-3 block h-px w-10 bg-gold" />
        <h2 className="font-display text-3xl text-ivory md:text-5xl">{title}</h2>
        {sub && <p className="mt-2 text-sm text-muted md:text-base">{sub}</p>}
      </div>
      {href && (
        <Link href={href} className="group flex shrink-0 items-center gap-1 text-sm text-gold hover:text-gold-light">
          {cta}
          <IconChevron size={16} className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
