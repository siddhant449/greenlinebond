import { Fragment } from "react";
import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { LineReveal } from "@/components/ui/line-reveal";
import { Reveal } from "@/components/ui/reveal";
import { RuleDraw } from "@/components/ui/rule-draw";
import { StockImage } from "@/components/ui/stock-image";
import { TextLink } from "@/components/ui/text-link";
import { sectionIds } from "@/data/site";
import { Floating, FloatingElement } from "@/components/fx/parallax-floating";
import { ImageReveal } from "./macro/image-reveal";
import { CraftLine } from "./story/craft-line";
import { ScrollDrift } from "./story/scroll-drift";
import styles from "./story/story.module.css";

/** The group's path (copy deck 5): each material came first, the adhesive last, where they all meet. */
const PATH = ["Handcraft", "Plywood", "Veneer", "Laminate"] as const;

/**
 * 3. Story (copy deck 5) on the umber chapter: walnut dark, lit warm from the top right. One screen.
 * Enerblock-style story split: copy left; right, a two-photo collage of the trade (a carpenter in his
 * workshop, the floor of a panel workshop), each opening with the image reveal. Along the foot, the
 * group's path: Handcraft → Plywood → Veneer → Laminate, then the adhesive in the showcase brass,
 * its station lit.
 *
 * Compact (phones, upright tablets; mobile.md 3, after Floema): the portrait runs full bleed across the
 * top of the canvas with the head, headline and link over its foot on a scrim, the paragraph below;
 * the workshop photo is a small inset at its corner that trails the page (the touch alternate for the
 * pointer collage); the path is a line of five stops that draws with the scroll: horizontal on upright
 * tablets, upright on phones with the labels to the right of the stops (CraftLine, story.module.css).
 */
export function Story() {
  return (
    <Chapter id={sectionIds.story} chapter="umber" labelledBy="story-title">
      <div className={`grid-page items-center gap-y-12 ${styles.grid}`}>
        <div className={`col-span-full md:col-span-4 lg:col-span-5 ${styles.copy}`}>
          <div className={styles.lead}>
            <ChapterHead index="03" name="Story" />
            <LineReveal
              as="h2"
              id="story-title"
              className={`mt-6 font-display text-[clamp(40px,5vw,92px)] leading-[0.98] font-light tracking-[-0.03em] ${styles.title}`}
              lines={[
                "The part",
                <Fragment key="l2">
                  <em className="text-highlight">between</em> the parts.
                </Fragment>,
              ]}
            />
            {/* Compact: the link sits over the portrait's foot with the head and headline. */}
            <Reveal delay={0.32} className={styles.leadLink}>
              <TextLink href={`#${sectionIds.film}`} arrow>
                Our story
              </TextLink>
            </Reveal>
          </div>
          <Reveal delay={0.2} className={`mt-8 max-w-[44ch] ${styles.body}`}>
            <p className="type-body text-ink-2">
              We started with handcraft. The work grew into plywood, veneer,
              laminate and decorative surfaces. One thing was still missing: the
              adhesive that holds them together. So we made it. Greenline Bond
              is the newest name in the group, and it goes where all the others
              meet.
            </p>
          </Reveal>
          <Reveal delay={0.32} className={`mt-8 ${styles.bodyLink}`}>
            {/* The About page is not part of this build: the story continues in the plant film. */}
            <TextLink href={`#${sectionIds.film}`} arrow>
              Our story
            </TextLink>
          </Reveal>
        </div>

        <div className={`relative col-span-full h-[min(62svh,620px)] md:col-span-4 lg:col-span-6 lg:col-start-7 ${styles.media}`}>
          {/* Collage depth on the pointer (docs/reference/interaction, 7: fancycomponents parallax-floating):
              the near photo drifts further than the far one, at most about 12 px. */}
          <Floating sensitivity={-0.45}>
            <FloatingElement
              id="story-far"
              depth={0.6}
              className={`top-0 right-0 h-full w-[62%] ${styles.far}`}
            >
              <ImageReveal className={`size-full rounded-media ${styles.farReveal}`}>
                <StockImage
                  name="story-carpenter"
                  alt="A carpenter in his workshop, seated beside a door frame he is making"
                  sizes="(min-width: 1100px) 30vw, (max-width: 767px) 100vw, (max-aspect-ratio: 1/1) 100vw, 60vw"
                  focus="40% 30%"
                  className="size-full"
                />
              </ImageReveal>
            </FloatingElement>
            <FloatingElement
              id="story-near"
              depth={1.6}
              className={`bottom-0 left-0 aspect-[4/3] w-[52%] ${styles.near}`}
            >
              {/* Compact: trails the page with the scroll instead of the pointer. */}
              <ScrollDrift className="size-full">
                <ImageReveal
                  delay={0.18}
                  className="size-full rounded-media shadow-[var(--elev)]"
                >
                  <StockImage
                    name="story-workshop"
                    alt="Workers in a workshop among stacked boards and panels"
                    sizes="(min-width: 1100px) 26vw, 50vw"
                    focus="50% 45%"
                    className="size-full"
                  />
                </ImageReveal>
              </ScrollDrift>
            </FloatingElement>
          </Floating>
          <div aria-hidden="true" className={styles.scrim} />
        </div>
      </div>

      {/* The group's path; the last station (the adhesive) is lit. */}
      <div className={`relative mt-12 md:mt-16 ${styles.pathWide}`}>
        <RuleDraw className="w-full" />
        <ol
          className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-5 md:grid-cols-[repeat(4,minmax(0,1fr))_auto]"
          aria-label="How the group grew"
        >
          {PATH.map((step, i) => (
            <Reveal
              key={step}
              as="li"
              index={i}
              count={5}
              className="flex items-center gap-3"
              play
            >
              <span
                className="path-node shrink-0"
                style={{ boxShadow: "inset 0 0 0 1.5px var(--ink-2)" }}
              />
              <span className="type-label text-ink-2">{step}</span>
            </Reveal>
          ))}
          <Reveal
            as="li"
            index={4}
            count={5}
            className="col-span-2 flex items-center gap-3 sm:col-span-1"
            play
          >
            <span className="path-node shrink-0" data-lit />
            <span className="type-label text-highlight">
              Adhesive · Greenline Bond
            </span>
          </Reveal>
        </ol>
      </div>

      {/* Compact: the path as a line of five stops that draws with the scroll (upright on phones). */}
      <CraftLine steps={PATH} last={["Adhesive ·", "Greenline Bond"]} />
    </Chapter>
  );
}
