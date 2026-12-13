import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { LineReveal } from "@/components/ui/line-reveal";
import { sectionIds } from "@/data/site";
import { FilmPlayer } from "./film/film-player";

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
 * 8. Film (copy deck 11) on the night chapter, one screen. Enerblock's framed film: the headline,
 * its second line landing on a rounded poster that opens from an inset frame as it scrolls in; the
 * PLAY disc follows the pointer; the film plays in a dialog (click-to-load facade).
 */
export function Film() {
  return (
    <Chapter id={sectionIds.film} chapter="night" labelledBy="film-title" style={{ ["--film-overlap" as string]: "clamp(28px, 3.4vw, 60px)" }}>
      <ChapterHead index="08" name="Film" context="Corporate film · 03:19" />
      <div className="mt-6">
        <FilmPlayer
          {...film}
          framed
          heading={
            <LineReveal
              id="film-title"
              className="font-display text-[clamp(44px,6.4vw,120px)] leading-[0.96] font-light tracking-[-0.035em]"
              lines={["51 tons a day", <em key="i" className="text-highlight">looks like this.</em>]}
            />
          }
          lede="Our film from the plant where Greenline Bond is made."
        />
      </div>
    </Chapter>
  );
}
