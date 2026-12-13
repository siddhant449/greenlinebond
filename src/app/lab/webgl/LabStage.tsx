"use client";

import { useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import SeamStage, { type SeamPhase } from "@/components/hero/seam-stage";
import styles from "./lab.module.css";

/*
 * Lab harness for the extracted hero stage (src/components/hero/seam-stage/).
 * Query flags: ?p=0.7 freezes the scrub (stills), ?hud shows fps / DPR / draw
 * calls, ?q=low runs the phone tier, ?capture renders the bare stage only
 * (used by scripts/seam/render-fallbacks.mjs; exposes window.__seam.render).
 */
type Flags = { p: number | null; hud: boolean; low: boolean; capture: boolean };

export default function LabStage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [flags, setFlags] = useState<Flags | null>(null);
  const [reduce, setReduce] = useState(false);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get("p");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the URL after hydration
    setFlags({ p: p === null ? null : parseFloat(p), hud: q.has("hud"), low: q.get("q") === "low", capture: q.has("capture") });
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!flags?.hud) return;
    const id = setInterval(() => {
      const s = (window as unknown as { __seam?: { fps: number[]; dpr: number; calls: number; tris: number; p: number } }).__seam;
      if (s && hudRef.current) hudRef.current.textContent = `fps ${s.fps.at(-1) ?? "-"}\ndpr ${s.dpr}\ncalls ${s.calls}\ntris ${s.tris}\np ${s.p.toFixed(3)}`;
    }, 250);
    return () => clearInterval(id);
  }, [flags?.hud]);

  const setData = (k: "phase" | "ready", v: string) => {
    if (trackRef.current) trackRef.current.dataset[k] = v;
  };

  const stage = flags && (
    <SeamStage
      progress={flags.p ?? scrollYProgress}
      quality={flags.low ? "low" : "high"}
      reducedMotion={reduce}
      debug={flags.hud || flags.capture || flags.p !== null}
      pixelBudget={flags.capture ? 8e6 : undefined}
      maxDpr={flags.capture ? 2 : undefined}
      onReady={() => setData("ready", "1")}
      onPhase={(ph: SeamPhase) => setData("phase", ph)}
      onError={() => {
        setData("ready", "1");
        setData("phase", "set");
      }}
    />
  );

  if (flags?.capture) {
    return (
      <main className={styles.main}>
        <div ref={trackRef} className={styles.captureBox}>
          {stage}
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      {/* Pinned stage: the track is tall, the stage is sticky inside it. */}
      <div ref={trackRef} className={styles.track} data-phase="board">
        <section className={styles.stage} aria-label="First the board. Now the bond.">
          <div className={styles.poster} aria-hidden />
          {stage}
          <div className={styles.grain} aria-hidden />
          <div ref={hudRef} className={styles.hud} hidden={!flags?.hud} />

          <header className={styles.bar}>
            <span className={styles.mark}>Greenline Bond</span>
            <span className={styles.lab}>lab / webgl v3</span>
          </header>

          <div className={styles.copy}>
            <h1 className={styles.h1}>
              <span className={styles.line1}>First the board.</span>
              <span className={styles.line2}>Now the bond.</span>
            </h1>
            <p className={styles.sub}>
              Furniture adhesive from a group that worked in plywood, veneer and
              laminate first.
            </p>
          </div>

          <p className={styles.caption}>
            <span className={styles.capNum}>2–3 h</span> bond forms
            <span className={styles.capSep} />
            <span className={styles.capNum}>24 h</span> full strength
            <span className={styles.capNote}>G9, marine ply, veneer and laminate</span>
          </p>

          <div className={styles.hint} aria-hidden>
            Scroll
          </div>
        </section>
      </div>

      <section className={styles.after}>
        <p className={styles.afterLabel}>Next section</p>
        <p className={styles.afterText}>
          The stage releases here. Everything below is ordinary DOM.
        </p>
      </section>
    </main>
  );
}
