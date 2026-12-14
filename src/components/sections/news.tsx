import { Fragment } from "react";
import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { LineReveal } from "@/components/ui/line-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { allNotesHref, newsPosts } from "@/data/news";
import { sectionIds } from "@/data/site";
import { NewsCompact } from "./news/news-compact";
import { NewsHotProvider } from "./news/news-hot";
import { NewsList, type NewsRow } from "./news/news-list";
import { NewsSlot } from "./news/news-slot";

/**
 * One picture per post, none used anywhere else on the page: three Unsplash photos (CREDITS.md) and
 * the launch post's own photograph from the live site.
 */
const pictures: Record<string, NewsRow["image"]> = {
  "/media/news/five-things.jpg": { stock: "lumber-shelves", focus: "50% 50%" },
  "/media/news/waterproof.jpg": { stock: "veneer-curve", focus: "50% 60%" },
  "/media/news/six-questions.jpg": { stock: "type-blocks", focus: "50% 50%" },
  "/media/news/launch.jpg": { src: "/media/news/launch.jpg", webp: "/media/news/launch" },
};

/**
 * 11. News (copy deck 14) on the bone chapter, one screen. The title on the left with a picture slot
 * under it; the four notes as a dated list on the right (news-list.tsx). Hovering or focusing a row
 * shows its note's picture in the slot with the image reveal (news-slot.tsx), so the picture never
 * covers a row. "All notes" on the label row.
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 10): the title, then the newest note as a
 * feature with its picture full width and the other three as thumbnail rows (news-compact.tsx). Both
 * layouts are in the server HTML, switched by CSS.
 */
export function News() {
  const rows: NewsRow[] = newsPosts.map((p) => ({ ...p, image: pictures[p.image] ?? { src: p.image } }));
  return (
    <Chapter id={sectionIds.news} chapter="bone" labelledBy="news-title" className="compact:[--chapter-pad:clamp(48px,6svh,72px)]">
      <ChapterHead
        index="11"
        name="News"
        context={
          <TextLink href={allNotesHref} bare arrow className="tracking-[0.08em]">
            All notes
          </TextLink>
        }
      />
      <NewsHotProvider>
        <div className="mt-6 grid-page items-start gap-y-10 compact:gap-y-8">
          {/* Wider screens: the title, and under it the picture slot, filling the column down to the
              list's last rule (news-slot.tsx). */}
          <div className="col-span-full md:col-span-3 lg:col-span-4 compact:col-span-full roomy:flex roomy:flex-col roomy:self-stretch">
            <LineReveal
              id="news-title"
              className="font-display text-[clamp(40px,5.4vw,104px)] leading-[0.98] font-light tracking-[-0.03em] compact:text-[clamp(44px,8vw,72px)] compact:md:[&>span]:mr-[0.2em] compact:md:[&>span]:inline-block"
              lines={[<Fragment key="l1">Workshop</Fragment>, <Fragment key="l2"><em>notes.</em></Fragment>]}
            />
            <Reveal className="mt-8 flex min-h-0 flex-1 flex-col compact:hidden" delay={0.12}>
              <NewsSlot rows={rows} />
            </Reveal>
          </div>
          <Reveal className="col-span-full md:col-span-5 lg:col-span-7 lg:col-start-6 compact:hidden">
            <NewsList rows={rows} />
          </Reveal>
          <Reveal className="col-span-full roomy:hidden">
            <NewsCompact rows={rows} allHref={allNotesHref} />
          </Reveal>
        </div>
      </NewsHotProvider>
    </Chapter>
  );
}
