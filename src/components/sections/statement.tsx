import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { sectionIds } from "@/data/site";
import { InkLine, type InkLineRow, type InkToken } from "./statement/ink-line";
import styles from "./statement/statement.module.css";

const w = (s: string): InkToken[] => s.split(" ").map((word) => ({ word }));

/** Copy deck 4, recommended line, set in four lines; the glue line is laid beneath the first. */
const rows: InkLineRow[] = [
  { tokens: w("The surface gets the compliments,"), rule: true },
  { tokens: [{ em: "the thin line" }, ...w("of adhesive beneath it")] },
  { tokens: w("does the work, and we learned") },
  { tokens: w("the surface before we made the line.") },
];

/**
 * 2. Brand statement (copy deck 4) on the bone chapter: one screen, no pin, no pictures. The display
 * sentence inks in with scroll (the ink-in move); when the ink reaches the end of "The surface gets the
 * compliments," a thin glue line is laid beneath it from page edge to page edge, its bead riding the
 * tip, so the sentence reads as a section through a panel: surface above, the line, the board below.
 * Compact (phones, upright tablets; mobile.md 2): one held screen of about 80 svh, the sentence centred
 * and set larger (statement.module.css).
 */
export function Statement() {
  return (
    <Chapter id={sectionIds.statement} chapter="bone" labelledBy="statement-title" className={styles.held}>
      <ChapterHead index="02" name="Statement" context="Ruhi Resins and Adhesives · Ahmedabad" />
      <InkLine
        id="statement-title"
        rows={rows}
        className={`mt-12 font-display text-[clamp(36px,5.5vw,116px)] leading-[1.04] font-light tracking-[-0.025em] text-ink md:mt-16 ${styles.sentence}`}
      />
    </Chapter>
  );
}
