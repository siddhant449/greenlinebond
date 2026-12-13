import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { LineReveal } from "@/components/ui/line-reveal";
import { contact, sectionIds } from "@/data/site";
import { MaterialIndex } from "./selector/material-index";

/**
 * 5. Which adhesive for which job (copy deck 8) on the Prussian chapter: cool dark, with the warm
 * clay showcase answering it. One screen: the headline is the instruction, then the typographic
 * material index and its answer.
 */
export function Selector() {
  return (
    <Chapter id={sectionIds.selector} chapter="prussian" labelledBy="selector-title">
      <ChapterHead index="05" name="Which adhesive" context="G3, G6, G9 and G11 all reach full strength in 24 hours" />
      <LineReveal
        as="h2"
        id="selector-title"
        className="mt-6 font-display text-[clamp(32px,3.6vw,64px)] leading-[1.02] font-light tracking-[-0.025em]"
        lines={["Name the material.", "We'll name the adhesive."]}
      />
      <div className="mt-8 md:mt-10">
        <MaterialIndex />
      </div>
      <p className="type-small mt-6 text-ink-2">
        Material not listed? Message us on{" "}
        <a className="tlink" href={contact.whatsappHref}>
          WhatsApp
        </a>{" "}
        and tell us what you are bonding.
      </p>
    </Chapter>
  );
}
