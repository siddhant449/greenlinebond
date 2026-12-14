import { Fragment } from "react";
import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { LineReveal } from "@/components/ui/line-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { allNotesHref, newsPosts } from "@/data/news";
import { sectionIds } from "@/data/site";
import { NewsCompact } from "./news/news-compact";
import { NewsList, type NewsRow } from "./news/news-list";

/**
 * One picture per post, none used anywhere else on the page: three Unsplash photos (CREDITS.md) and
 * the launch post's own photograph from the live site.
 */
const pictures: Record<string, NewsRow["image"]> = {
  "/media/news/five-things.jpg": { stock: "lumber-shelves", focus: "50% 50%" },
  "/media/news/waterproof.jpg": { stock: "veneer-curve", focus: "50% 60%" },
  "/media/news/six-questions.jpg": { stock: "type-blocks", focus: "50% 50%" },
  "/media/news/launch.jpg": { src: "/media/news/launch.jpg" },
};

/**
 * 11. News (copy deck 14) on the bone chapter, one screen. The title on the left; the four notes as a
 * dated list on the right whose pictures follow the pointer (news-list.tsx). "All notes" on the label row.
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
      <div className="mt-6 grid-page items-start gap-y-10 compact:gap-y-8">
        <LineReveal
          id="news-title"
          className="col-span-full font-display text-[clamp(40px,5.4vw,104px)] leading-[0.98] font-light tracking-[-0.03em] md:col-span-3 lg:col-span-4 compact:col-span-full compact:text-[clamp(44px,8vw,72px)] compact:md:[&>span]:mr-[0.2em] compact:md:[&>span]:inline-block"
          lines={[<Fragment key="l1">Workshop</Fragment>, <Fragment key="l2"><em>notes.</em></Fragment>]}
        />
        <Reveal className="col-span-full md:col-span-5 lg:col-span-7 lg:col-start-6 compact:hidden">
          <NewsList rows={rows} />
        </Reveal>
        <Reveal className="col-span-full roomy:hidden">
          <NewsCompact rows={rows} allHref={allNotesHref} />
        </Reveal>
      </div>
    </Chapter>
  );
}
