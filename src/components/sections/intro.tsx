import { IntroController } from "./intro/intro-controller";
import styles from "./intro/intro.module.css";

const ROOT = "Bond";
const ING = "ing";

/**
 * 0. Intro (direction.md section 3 and 4.0, copy deck 1). An overlay over the hero, not a section:
 * paper ground, a hairline drawing at 58% with a three-digit count at its right end, "Bonding" rising
 * letter by letter above it and turning into "Bonded." (the italic second voice), then the paper
 * splits along the line onto the hero stage and the line glints gold for 0.2 s. 1.6 s in total.
 *
 * Never blocks: the hero HTML is underneath from the first byte (LCP is the headline). It is drawn
 * only when the pre-hydration boot script put `intro` on <html> (first visit of the session, no
 * hash, no reduced motion), runs on CSS alone and ends itself, and any input skips it.
 * Model: Originkit Masthead Reveal (built by hand), Inversa's line-and-readout, Lightweight's hairline.
 */
export function Intro() {
  return (
    <div id="intro" className={styles.overlay} aria-hidden="true">
      <div className={styles.top}>
        <div className={`container-page ${styles.wordRow}`}>
          <span className={`type-display-xl ${styles.mask}`}>
            {ROOT.split("").map((ch, i) => (
              <span key={i} className={styles.ch} style={{ ["--i" as string]: i }}>
                {ch}
              </span>
            ))}
            <span className={styles.swap}>
              <span className={styles.ing}>
                {ING.split("").map((ch, i) => (
                  <span key={i} className={styles.ch} style={{ ["--i" as string]: ROOT.length + i }}>
                    {ch}
                  </span>
                ))}
              </span>
              <em className={styles.ed}>ed.</em>
            </span>
          </span>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={`container-page ${styles.countRow}`}>
          <span className={`type-label ${styles.count}`} />
        </div>
      </div>
      <div className={styles.lineBox}>
        <div className={`container-page ${styles.lineWrap}`}>
          <span className={styles.line} />
        </div>
      </div>
      <IntroController targetId="intro" />
    </div>
  );
}
