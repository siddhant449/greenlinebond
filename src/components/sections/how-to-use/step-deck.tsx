import type { CSSProperties } from "react";
import { StockImage } from "@/components/ui/stock-image";
import type { PanelStep } from "./step-panels";
import styles from "./how-to-use.module.css";

/**
 * How to use on phones and upright tablets (docs/design/mobile.md 9, Floema's stacked panels): the
 * five steps as photo cards that stick under the header and stack, each 12 px lower than the last,
 * the next sliding over it. Number, verb and sentence sit on each card's foot. Pure CSS sticky, so it
 * is a Server Component; under reduced motion it is the same plain sticky (there is nothing else).
 */
export function StepDeck({ steps }: { steps: readonly PanelStep[] }) {
  return (
    <ol className={styles.deck} aria-label="Five steps">
      {steps.map((s, i) => (
        <li key={s.verb} className={styles.card} style={{ "--i": i } as CSSProperties}>
          <StockImage name={s.photo} alt="" sizes="100vw" focus={s.focus} className={styles.photo} />
          <span className={styles.shade} aria-hidden="true" />
          <div className={styles.foot}>
            <p className="type-label">
              <span className="sr-only">Step </span>
              {String(i + 1).padStart(2, "0")}
              <span aria-hidden="true"> / {String(steps.length).padStart(2, "0")}</span>
            </p>
            <p className={styles.verb}>{s.verb}</p>
            <p className={`type-small ${styles.line}`}>{s.sentence}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
