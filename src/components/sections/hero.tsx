import { CampaignMark } from "@/components/brand/campaign-mark";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { dealerCta, sectionIds } from "@/data/site";
import { FirstFramePreload, FirstFrameScript } from "./hero/first-frame";
import { HeroStage } from "./hero/hero-stage";
import styles from "./hero/hero.module.css";
import { CALLOUTS, RAIL } from "./hero/steps";

const lede =
  "Greenline Bond comes from a group that worked in plywood, veneer and laminate before it made adhesive, and every adhesive in the range is made for a named material.";

/**
 * 1. Hero + seam stage (direction 4.1 and 5, copy deck 3). Stage ground in both themes.
 *
 * Load: "First the board." rises from its mask (or is already in place when the intro's seam opens),
 * "Now the bond." fades up beside it as an 18 % ghost of its gold fill, and the stage's first frame is
 * there as a picture (first-frame.tsx) until the live one takes over unseen: the brand's man at the
 * bench, spreading the adhesive on the first board, the six packs beside him; lock-up, sentence, CTAs and proofs fade up 16 px at item stagger 0.12. Scroll (pinned
 * 300 svh; 260 svh on compact screens) tells one joint with one spread, his: the scraper draws across,
 * the second board comes down on that adhesive, the range lands on top pack by pack and presses it, and
 * at 84 % "Now the bond." inks to its full gold light (the ink-in move, played once) and the campaign
 * mark's gold strip slides home; the glint runs the seam, and at the set state the G9 proof lights its
 * rule and reads "bond forms · full strength in 24 h".
 * All copy is server HTML and animates on CSS alone (no hydration wait; LCP is the headline);
 * the client leaf (HeroStage) owns the pin, the stage and the scroll thresholds.
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 1, after Royal Beverage): a centred poster, one
 * screen, the stage filling all of it. Lock-up and title at the top, him rising into the title, the packs
 * in an arc in front of the board, the campaign mark under them, the two buttons on the foot. The scene
 * sizes itself to the room between the title and the mark (scene.ts). When the scrub starts the CTAs
 * fade and the step caption takes their place: the rail laid flat (four segments filling from --hp)
 * over one line of the callout copy that swaps per step (mask rise). The floating callouts are off.
 * After the pin: the sentence, then the three proofs as rows.
 */
export function Hero() {
  return (
    <section id={sectionIds.hero} aria-labelledby="hero-title" data-ground="stage" className="ground-stage relative">
      {/* Hold the first paint until the hero's markup is in (React puts this in <head>), so the page
          never shows its bare ground for a frame first. Browsers without rel="expect" ignore it. */}
      <link rel="expect" href={`#${sectionIds.hero}`} blocking="render" />
      <FirstFramePreload />
      <HeroStage>
        <div className={styles.copy}>
          <div className={`container-page grid-page ${styles.copyGrid}`}>
            <p className={`${styles.item} ${styles.lockup}`} style={{ ["--i" as string]: 0 }}>
              <span className="type-label block text-band-label">Banaye Har Jod Majboot</span>
              <span className="type-label mt-1 block text-ink-2 normal-case tracking-normal">
                Make every joint strong.
              </span>
            </p>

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
                <Button href={`#${sectionIds.range}`}>
                  See the range
                </Button>
                <Button href={dealerCta.href} variant="secondary">
                  {dealerCta.label}
                </Button>
              </div>

              {/* Compact only: the step caption, in the CTAs' place once the scrub starts. The rail
                  laid flat (each segment fills from --hp) over one line of the callout copy per step. */}
              <div className={styles.steps} aria-hidden="true">
                <ol className={styles.stepBar} data-hp="">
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

        {/* The campaign's lock-up, top right as on the brand's own banners. It stands with him in the opening
            frame, leaves with him, and signs the closed joint: its gold strip slides home at Bond. */}
        <div className={styles.campaign} data-campaign="">
          <div className={styles.item} style={{ ["--i" as string]: 3 }}>
            <CampaignMark className={styles.mark} />
          </div>
        </div>

        <div className={styles.proofsBox}>
          {/* The seam, step by step: each bar fills with the scroll through its part of the pin (--hp,
              written by HeroStage). It continues the proofs' rule to the right margin. */}
          <ol aria-hidden="true" data-hp="" className={`${styles.item} ${styles.rail}`} style={{ ["--i" as string]: 3 }}>
            {RAIL.map((s, i) => (
              <li key={s.name} className={styles.railItem} style={{ ["--a" as string]: s.a, ["--b" as string]: s.b }}>
                <span className={styles.railBar} />
                <span className="type-label">
                  <span className="text-band-label">{String(i + 1).padStart(2, "0")}</span> {s.name}
                </span>
              </li>
            ))}
          </ol>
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
      </HeroStage>
      <FirstFrameScript />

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
