import { TextLink } from "@/components/ui/text-link";
import { Picture } from "./picture";
import type { NewsRow } from "./news-list";
import styles from "./news.module.css";

/**
 * The notes on phones and upright tablets (docs/design/mobile.md 10): the newest as a feature with
 * its own picture, the rest as thumbnail rows. Every picture is the note's own, so nothing repeats.
 * Pure CSS (press fill on :active), so a Server Component.
 */
export function NewsCompact({ rows, allHref }: { rows: readonly NewsRow[]; allHref: string }) {
  const [first, ...rest] = rows;
  if (!first) return null;
  return (
    <div>
      <a href={first.href} className={styles.feature}>
        <span className={styles.featurePicture} aria-hidden="true">
          <Picture image={first.image} sizes="100vw" className="size-full" />
        </span>
        <time dateTime={first.date} className="type-label mt-4 block text-ink-2">
          {first.dateLabel}
        </time>
        <span
          className={`${styles.featureTitle} mt-2 block font-display text-[clamp(28px,5.2vw,44px)] leading-[1.06] font-light tracking-[-0.015em] text-ink`}
        >
          {first.title}
        </span>
      </a>

      <ol className="mt-8 border-t border-hairline">
        {rest.map((r) => (
          <li key={r.href} className="border-b border-hairline">
            <a href={r.href} className={styles.row}>
              <span className={styles.tile} aria-hidden="true">
                <span className={styles.fill} />
              </span>
              <span className={styles.thumb} aria-hidden="true">
                <Picture image={r.image} sizes="96px" className="size-full" />
              </span>
              <span className="min-w-0">
                <time dateTime={r.date} className="type-label block text-ink-2">
                  {r.dateLabel}
                </time>
                <span className="mt-1.5 block font-display text-[clamp(22px,3.6vw,30px)] leading-[1.1] font-light tracking-[-0.01em] text-ink">
                  {r.title}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      {/* On a phone the label row's "All notes" is hidden (ChapterHead shows its context from sm up). */}
      <TextLink href={allHref} arrow className="mt-6 sm:hidden">
        All notes
      </TextLink>
    </div>
  );
}
