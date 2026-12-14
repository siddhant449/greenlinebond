import type { CSSProperties } from "react";
import { stock, type StockName } from "@/data/stock";
import { stockBlur } from "@/data/stock-blur";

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

const WIDTHS = [640, 960, 1400, 2000] as const;

/**
 * `sizes` as given, with phones and upright tablets asked for less: a phone at 3× takes the 960
 * encode for a full-width slot (about 2.5×), not the 2000 one, which is sharp in the hand and a
 * third of the bytes. The slot on small screens is the list's last (unconditioned) entry.
 */
export function compactSizes(sizes: string) {
  const fallback = sizes.split(",").at(-1)!.trim();
  return `(max-width: 767px) calc(${fallback} * 0.7), (max-width: 1099px) and (max-aspect-ratio: 1/1) calc(${fallback} * 0.85), ${sizes}`;
}

/**
 * A pre-encoded stock photo (WebP at 640, 960, 1400 and 2000 px, scripts/stock/encode.mjs; credits in
 * public/media/stock/CREDITS.md). Plain <img> so the encodes are served as they are; it fills its box
 * (object-cover). A 20 px placeholder of the same photo sits blurred underneath until it arrives, so a
 * slow connection shows the picture coming in, never an empty box.
 */
export function StockImage({ name, alt = "", sizes = "50vw", className, style, focus, priority }: StockImageProps) {
  const { w, h } = stock[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-encoded WebP set, no re-encode wanted
    <img
      src={`/media/stock/${name}-960.webp`}
      srcSet={WIDTHS.map((x) => `/media/stock/${name}-${x}.webp ${x}w`).join(", ")}
      sizes={compactSizes(sizes)}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={{
        objectFit: "cover",
        objectPosition: focus,
        backgroundImage: `url(${stockBlur[name]})`,
        backgroundSize: "cover",
        backgroundPosition: focus ?? "50% 50%",
        ...style,
      }}
    />
  );
}
