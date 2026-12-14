import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { dealerCta, sectionIds } from "@/data/site";
import { HeroStage } from "./hero/hero-stage";
import styles from "./hero/hero.module.css";
import { CALLOUTS, RAIL } from "./hero/steps";

const lede =
  "Greenline Bond comes from a group that worked in plywood, veneer and laminate before it made adhesive, and every adhesive in the range is made for a named material.";

/**
 * 1. Hero + seam stage (direction 4.1 and 5, copy deck 3). Stage ground in both themes.
 *
 * Load: "First the board." rises from its mask (or is already in place when the intro's seam opens),
 * "Now the bond." fades up beside it as an 18 % ghost of its gold fill, the stage's key light comes up
 * on the first board, lock-up, sentence, CTAs and proofs fade up 16 px at item stagger 0.12. Scroll
 * (pinned 230 svh; 200 svh on compact screens): the bead is laid, the second board closes, "Now the
 * bond." inks to its full gold light at 62 % (the ink-in move, played once), the glint runs the seam,
 * and at the set state the G9 proof lights its rule and reads "bond forms · full strength in 24 h".
 * All copy is server HTML and animates on CSS alone (no hydration wait; LCP is the headline);
 * the client leaf (HeroStage) owns the pin, the stage and the scroll thresholds.
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 1, after Lightweight): the pinned frame is one
 * screen, lock-up and title at the top, the stage filling the rest from under the CTA row (about the
 * lower 60 %; the camera frames the boards to the width, just above the stage's middle). When the scrub
 * reaches Spread the CTAs fade and the step caption takes their place: the rail laid flat (four
 * segments filling from --hp) over one line of the callout copy that swaps per step (mask rise). The
 * floating callouts are off. After the pin: the sentence, then the three proofs as rows.
 */
export function Hero() {
  return (
    <section id={sectionIds.hero} aria-labelledby="hero-title" data-ground="stage" className="ground-stage relative">
      <HeroStage>
        <div className={styles.copy}>
          <div className={`container-page grid-page ${styles.copyGrid}`}>
            <p className={`${styles.item} ${styles.lockup}`} style={{ ["--i" as string]: 0 }}>
              <span className="type-label block text-band-label">Banaye Har Jod Majboot</span>
              <span className="type-label mt-1 block text-ink-2 normal-case tracking-normal">
                Make every joint strong.
              </span>
            </p>

            {/* The seam, step by step: each bar fills with the scroll through its part of the pin (--hp,
                written by HeroStage). Fills the top right on the lockup's line. */}
            <ol aria-hidden="true" className={`${styles.item} ${styles.rail}`} style={{ ["--i" as string]: 0 }}>
              {RAIL.map((s, i) => (
                <li key={s.name} className={styles.railItem} style={{ ["--a" as string]: s.a, ["--b" as string]: s.b }}>
                  <span className="type-label">
                    <span className="text-band-label">{String(i + 1).padStart(2, "0")}</span> {s.name}
                  </span>
                  <span className={styles.railBar} />
                </li>
              ))}
            </ol>

            <h1 id="hero-title" className={`type-display ${styles.title}`}>
              <span className={styles.mask}>
                <span className={styles.l1}>First the board.</span>
              </span>{" "}
              <span className={styles.mask}>
                <em className={`text-gold-light ${styles.l2}`} data-reveal>
                  Now the bond.
                </em>
              </span>
            </h1>

            <p className={`type-lede text-ink-2 ${styles.item} ${styles.lede}`} style={{ ["--i" as string]: 1 }}>
              {lede}
            </p>

            <div className={`${styles.item} ${styles.ctaRow}`} style={{ ["--i" as string]: 2 }}>
              <div className={styles.ctas}>
                <Button href={`#${sectionIds.range}`} arrow>
                  See the range
                </Button>
                <Button href={dealerCta.href} variant="secondary">
                  {dealerCta.label}
                </Button>
              </div>

              {/* Compact only: the step caption, in the CTAs' place once the scrub reaches Spread. The rail
                  laid flat (each segment fills from --hp) over one line of the callout copy per step. */}
              <div className={styles.steps} aria-hidden="true">
                <ol className={styles.stepBar}>
                  {RAIL.map((s, i) => (
                    <li key={s.name} className={styles.stepSeg} style={{ ["--a" as string]: s.a, ["--b" as string]: s.b }}>
                      <span className="type-label">
                        <span className="text-band-label">{String(i + 1).padStart(2, "0")}</span> {s.name}
                      </span>
                      <span className={styles.railBar} />
                    </li>
                  ))}
                </ol>
                <p className={`type-lede ${styles.stepCaps}`}>
                  {CALLOUTS.map((c) => (
                    <span key={c.step} className={styles.capMask}>
                      <span className={styles.cap}>{c.text}</span>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.proofsBox}>
          <dl className={`container-page ${styles.item} ${styles.proofs}`} style={{ ["--i" as string]: 3 }}>
            <div className={styles.proof}>
              <dt className="sr-only">Plant capacity</dt>
              <dd className={styles.figure}>51 tons a day</dd>
              {/* The visible labels repeat the sr-only terms, so they are hidden from assistive tech. */}
              <dd aria-hidden="true" className={`type-label text-ink-2 ${styles.proofLabel}`}>Plant capacity</dd>
            </div>
            <div className={`${styles.proof} ${styles.proofG9}`}>
              <dt className="sr-only">Bond time with G9</dt>
              <dd className={styles.figure}>2–3 h</dd>
              <dd className={`type-label text-ink-2 ${styles.proofLabel} ${styles.swapLabel}`}>
                <span aria-hidden="true" className={styles.labelIdle}>Bond time, G9</span>
                <span className={styles.labelSet}>
                  <span className={styles.wide}>Bond forms · </span>Full strength in 24 h
                </span>
              </dd>
            </div>
            <div className={styles.proof}>
              <dt className="sr-only">Pack sizes across the range</dt>
              <dd className={styles.figure}>800 g to 60 kg</dd>
              <dd aria-hidden="true" className={`type-label text-ink-2 ${styles.proofLabel}`}>Pack sizes</dd>
            </div>
          </dl>
        </div>

        <div className={`type-label ${styles.cue}`} aria-hidden="true">
          <span>Scroll</span>
          <span className={styles.cueLine} />
        </div>
      </HeroStage>

      {/* Portrait screens: the sentence follows the pinned stage, so the stage keeps the lower part.
          Compact: then the three proofs as rows (figure left, label right, hairline between); the G9
          row reads the set state from the track (data-set) as the corner row does. */}
      <div className={styles.after}>
        <div className="container-page">
          <p className={`type-lede text-ink-2 ${styles.ledeAfter}`} aria-hidden="true">
            {lede}
          </p>
          <dl className={styles.rows}>
            <Reveal index={0} count={3} className={styles.row}>
              <dt className="sr-only">Plant capacity</dt>
              <dd className={styles.rowFigure}>51 tons a day</dd>
              <dd aria-hidden="true" className={`type-label text-ink-2 ${styles.rowLabel}`}>Plant capacity</dd>
            </Reveal>
            <Reveal index={1} count={3} className={`${styles.row} ${styles.rowG9}`}>
              <dt className="sr-only">Bond time with G9</dt>
              <dd className={styles.rowFigure}>2–3 h</dd>
              <dd className={`type-label text-ink-2 ${styles.rowLabel} ${styles.swapLabel}`}>
                <span aria-hidden="true" className={styles.labelIdle}>Bond time, G9</span>
                <span className={styles.labelSet}>
                  <span className={styles.setLead}>
                    Bond forms<span className={styles.setSep}> · </span>
                  </span>
                  Full strength in 24 h
                </span>
              </dd>
            </Reveal>
            <Reveal index={2} count={3} className={styles.row}>
              <dt className="sr-only">Pack sizes across the range</dt>
              <dd className={styles.rowFigure}>800 g to 60 kg</dd>
              <dd aria-hidden="true" className={`type-label text-ink-2 ${styles.rowLabel}`}>Pack sizes</dd>
            </Reveal>
          </dl>
        </div>
      </div>
    </section>
  );
}
