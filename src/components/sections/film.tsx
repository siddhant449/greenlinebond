import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { LineReveal } from "@/components/ui/line-reveal";
import { sectionIds } from "@/data/site";
import { FilmPlayer } from "./film/film-player";
import styles from "./film/film.module.css";

/**
 * The corporate film on YouTube ("GREEN BOND Corporate Video", 199 s, published by the brand's agency).
 * Poster: a frame from the film (the adhesive mixer in the plant), cropped clear of the burnt-in logo
 * and graded low-key with sharp. The video itself is never downloaded or self-hosted.
 */
const film = {
  youtubeId: "xnmbUKcU4qk",
  title: "GREEN BOND Corporate Video",
  length: "03:19",
  lengthSpoken: "3 minutes 19 seconds",
  poster: {
    src: "/media/film/poster-mixer.jpg",
    width: 1152,
    height: 648,
    alt: "Inside a mixer at the Greenline Bond plant: white adhesive turning under the paddle.",
  },
} as const;

/**
 * 8. Film (copy deck 11) on the night chapter, one screen. Enerblock's framed film: a rounded poster
 * as tall as the screen leaves, opening from an inset frame as it scrolls in, with the headline set
 * inside the frame along its top (on the picture's falloff, never across its edge); the PLAY disc
 * follows the pointer; the film plays in a dialog (click-to-load facade).
 * Compact: the poster across the canvas with the headline over its foot (film-player.tsx).
 */
export function Film() {
  return (
    <Chapter
      id={sectionIds.film}
      chapter="night"
      labelledBy="film-title"
      className={`compact:[--chapter-pad:clamp(48px,6svh,72px)] ${styles.chapter}`}
    >
      {/* Compact: the running time is on the poster's top edge, right under this row, so not here too. */}
      <ChapterHead index="08" name="Film" context={<span className="compact:hidden">Corporate film · 03:19</span>} />
      <div className="mt-6 compact:mt-0">
        <FilmPlayer
          {...film}
          framed
          heading={
            <LineReveal
              id="film-title"
              className="font-display text-[clamp(44px,min(6.4vw,12svh),120px)] leading-[0.96] font-light tracking-[-0.035em] compact:text-[clamp(44px,8vw,72px)]"
              lines={["51 tons a day", <em key="i" className="text-highlight">looks like this.</em>]}
            />
          }
          lede="Our film from the plant where Greenline Bond is made."
        />
      </div>
    </Chapter>
  );
}
