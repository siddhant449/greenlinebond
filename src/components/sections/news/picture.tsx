import { compactSizes, StockImage } from "@/components/ui/stock-image";
import type { StockName } from "@/data/stock";

/** `webp`: the base path of a -640 / -960 WebP pair (scripts/stock/encode.mjs), served in place of `src`. */
export type NewsImage = { stock: StockName; focus?: string } | { src: string; webp?: string };

/** A note's picture: a stock photo by name, or the post's own photograph by path. Fills its box. */
export function Picture({ image, sizes, className }: { image: NewsImage; sizes: string; className?: string }) {
  if ("stock" in image) return <StockImage name={image.stock} focus={image.focus} sizes={sizes} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- the live site's own photograph, served as is
    <img
      src={image.webp ? `${image.webp}-960.webp` : image.src}
      srcSet={image.webp ? `${image.webp}-640.webp 640w, ${image.webp}-960.webp 960w` : undefined}
      sizes={image.webp ? compactSizes(sizes) : undefined}
      alt=""
      loading="lazy"
      decoding="async"
      className={className}
      style={{ objectFit: "cover" }}
    />
  );
}
