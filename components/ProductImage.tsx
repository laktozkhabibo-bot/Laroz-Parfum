import { asset, srcSet } from "@/lib/catalog";

/** Lazy WebP image with an elegant shimmer while loading. */
export function ProductImage({
  src,
  alt,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
  className = "",
  imgClassName = "",
  style,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`skeleton relative aspect-square overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(src)}
        srcSet={srcSet(src)}
        sizes={sizes}
        alt={alt}
        width={900}
        height={900}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={`img-fade relative z-[1] h-full w-full object-cover ${imgClassName}`}
        style={style}
      />
    </div>
  );
}
