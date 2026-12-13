import type { CSSProperties } from "react";
import { stock, type StockName } from "@/data/stock";

type StockImageProps = {
  name: StockName;
  /** Empty for decorative images (the default). */
  alt?: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  /** object-position, e.g. "50% 30%". */
  focus?: string;
  priority?: boolean;
};

/**
 * A pre-encoded stock photo (WebP at 1000 and 2000 px; credits in public/media/stock/CREDITS.md).
 * Plain <img> so the encodes are served as they are; it fills its box (object-cover).
 */
export function StockImage({ name, alt = "", sizes = "50vw", className, style, focus, priority }: StockImageProps) {
  const { w, h } = stock[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-encoded WebP pair, no re-encode wanted
    <img
      src={`/media/stock/${name}-1000.webp`}
      srcSet={`/media/stock/${name}-1000.webp 1000w, /media/stock/${name}-2000.webp 2000w`}
      sizes={sizes}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className}
      style={{ objectFit: "cover", objectPosition: focus, ...style }}
    />
  );
}
