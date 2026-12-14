import { BottomBar } from "@/components/site/bottom-bar";
import { Header } from "@/components/site/header";
import { ImageWarmup } from "@/components/site/image-warmup";
import { Benefits } from "@/components/sections/benefits";
import { Closing } from "@/components/sections/closing";
import { Film } from "@/components/sections/film";
import { Hero } from "@/components/sections/hero";
import { HowToUse } from "@/components/sections/how-to-use";
import { Intro } from "@/components/sections/intro";
import { News } from "@/components/sections/news";
import { Numbers } from "@/components/sections/numbers";
import { Range } from "@/components/sections/range";
import { Selector } from "@/components/sections/selector";
import { Statement } from "@/components/sections/statement";
import { Story } from "@/components/sections/story";

/**
 * The home page (direction.md section 4). Each section lives in its own file under
 * src/components/sections/ so section agents can replace one without touching the others.
 * Rhythm: stage → paper ×2 → surface → paper → band → paper → film → paper → surface → paper → band.
 */
export default function Home() {
  return (
    <>
      {/* Skip link: the first stop for keyboard users, past the eight header controls. */}
      <a
        href="#main"
        className="skip-link rounded-full bg-cta px-5 py-3 font-sans text-[15px] font-medium text-cta-ink"
      >
        Skip to content
      </a>
      <Header />
      <Intro />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <div id="top" />
        <Hero />
        <Statement />
        <Story />
        <Range />
        <Selector />
        <Benefits />
        <Numbers />
        <Film />
        <HowToUse />
        <News />
        <Closing />
      </main>
      <BottomBar />
      <ImageWarmup />
    </>
  );
}
