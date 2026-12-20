import Link from "next/link";
import { IconArrow } from "./Icons";

export function SectionHeader({ title, sub, eyebrow, href, cta, center = false }: { title: string; sub?: string; eyebrow?: string; href?: string; cta?: string; center?: boolean }) {
  return (
    <div data-reveal className={`mb-8 flex flex-wrap items-end gap-x-6 gap-y-4 md:mb-12 ${center ? "flex-col items-center text-center" : "justify-between"}`}>
      <div className={center ? "flex flex-col items-center" : ""}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="font-display text-[1.75rem] leading-tight text-fg md:text-[2.6rem]">{title}</h2>
        {sub && <p className="mt-2.5 max-w-xl text-[15px] leading-7 text-muted md:text-base">{sub}</p>}
      </div>
      {href && (
        <Link href={href} className="btn-ghost group flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-fg">
          {cta}
          <IconArrow size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </Link>
      )}
    </div>
  );
}
