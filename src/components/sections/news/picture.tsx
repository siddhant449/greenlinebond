import { StockImage } from "@/components/ui/stock-image";
import type { StockName } from "@/data/stock";

export type NewsImage = { stock: StockName; focus?: string } | { src: string };

/** A note's picture: a stock photo by name, or the post's own photograph by path. Fills its box. */
export function Picture({ image, sizes, className }: { image: NewsImage; sizes: string; className?: string }) {
  if ("stock" in image) return <StockImage name={image.stock} focus={image.focus} sizes={sizes} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- the live site's own photograph, served as is
    <img src={image.src} alt="" loading="lazy" decoding="async" className={className} style={{ objectFit: "cover" }} />
  );
}
