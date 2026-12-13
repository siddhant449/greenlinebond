"use client";

import { useEffect, useRef } from "react";
import { easeArrive, clamp01 } from "./easing";
import { createSeamScene, phaseOf, type SeamPhase, type SeamScene } from "./scene";
import type { SeamStageProps } from "./types";
import styles from "./seam-stage.module.css";

type Debug = {
  fps: number[];
  frames: number;
  p: number;
  calls: number;
  tris: number;
  dpr: number;
  readyMs: number;
  render?: (p: number, light?: number) => void;
};

/**
 * The WebGL leaf. Owns time (progress smoothing and the light-up); the scene
 * itself is a pure function of (p, light). Renders on demand: the loop runs
 * only while something is moving, and never off screen or in a hidden tab.
 */
export default function SeamStageCanvas({
  progress = 0,
  smoothing = 0.24,
  quality = "high",
  theme = "dark",
  reducedMotion = false,
  lit = true,
  onReady,
  onPhase,
  onFrame,
  onError,
  textureBase = "/media/seam/tex",
  maxDpr,
  pixelBudget,
  className,
  debug = false,
}: SeamStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Live values the frame loop reads without re-running the effect.
  const live = useRef({ progress, smoothing, lit, onReady, onPhase, onFrame, onError, reducedMotion });
  const kickRef = useRef<() => void>(() => {});
  const sceneRef = useRef<SeamScene | null>(null);
  const themeRef = useRef(theme);
  useEffect(() => {
    live.current = { progress, smoothing, lit, onReady, onPhase, onFrame, onError, reducedMotion };
    kickRef.current();
  });

  // Theme: ground, fog and exposure follow the page theme; one new frame, no rebuild.
  useEffect(() => {
    themeRef.current = theme;
    sceneRef.current?.setTheme(theme);
    kickRef.current();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const box = canvas.parentElement ?? canvas;

    let scene: SeamScene;
    try {
      scene = createSeamScene({ canvas, quality, textureBase, maxDpr, pixelBudget });
      scene.setTheme(themeRef.current);
      sceneRef.current = scene;
    } catch (err) {
      live.current.onError?.(err);
      return;
    }

    let disposed = false;
    let ready = false;
    let raf = 0;
    let onScreen = true;
    let target = 0;
    let p = 0;
    let litAt = -1;
    let last = performance.now();
    let phase: SeamPhase | "" = "";
    const dbg: Debug = { fps: [], frames: 0, p: 0, calls: 0, tris: 0, dpr: 1, readyMs: 0 };
    let secStart = last, secFrames = 0;

    const read = () => {
      const src = live.current.progress;
      return clamp01(typeof src === "number" ? src : src.get());
    };
    target = read();
    p = target;

    let unsub: (() => void) | undefined;
    const subscribe = () => {
      unsub?.();
      const src = live.current.progress;
      unsub = typeof src === "number" ? undefined : src.on("change", () => kick());
    };
    subscribe();
    let lastSrc = live.current.progress;

    const resize = () => {
      scene.resize(box.clientWidth, box.clientHeight);
      kick();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) kick();
    });
    io.observe(box);
    const onVis = () => kick();
    document.addEventListener("visibilitychange", onVis);

    // Pointer parallax: mouse only; the target is −1..1 from the viewport centre, back to 0 when the
    // pointer leaves the window or the tab blurs. Damped in the frame loop (τ 0.45 s, duration.m).
    const tilt = { x: 0, y: 0 };
    const aim = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || live.current.reducedMotion) return;
      aim.x = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
      aim.y = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
      kick();
    };
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      aim.x = aim.y = 0;
      kick();
    };
    const onBlur = () => {
      aim.x = aim.y = 0;
      kick();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("pointerout", onOut);
    window.addEventListener("blur", onBlur);

    function frame(now: number) {
      raf = 0;
      if (disposed || !ready) return;
      const L = live.current;
      if (L.progress !== lastSrc) {
        lastSrc = L.progress;
        subscribe();
      }
      // rAF timestamps can precede a performance.now() taken earlier in the
      // same frame: clamp, or a negative dt makes the smoothing diverge.
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      target = L.reducedMotion ? 1 : read();
      const k = L.smoothing > 0 && !L.reducedMotion ? 1 - Math.exp(-dt / L.smoothing) : 1;
      p += (target - p) * k;
      if (Math.abs(target - p) < 1e-4) p = target;

      // Light-up: 1.6 s ease.arrive, from the moment `lit` turns true.
      if (L.lit && litAt < 0) litAt = now;
      const light = L.reducedMotion ? 1 : litAt < 0 ? 0 : easeArrive(clamp01((now - litAt - 150) / 1600));

      const kt = 1 - Math.exp(-dt / 0.45);
      tilt.x += (aim.x - tilt.x) * kt;
      tilt.y += (aim.y - tilt.y) * kt;
      const tilting = Math.abs(aim.x - tilt.x) + Math.abs(aim.y - tilt.y) > 1e-3;
      if (!tilting) {
        tilt.x = aim.x;
        tilt.y = aim.y;
      }
      scene.render(p, light, tilt);
      L.onFrame?.(p, scene.project);

      const next = phaseOf(p);
      if (next !== phase) {
        phase = next;
        L.onPhase?.(next);
      }

      if (debug) {
        dbg.frames++;
        secFrames++;
        if (now - secStart >= 1000) {
          dbg.fps.push(Math.round((secFrames * 1000) / (now - secStart)));
          secFrames = 0;
          secStart = now;
        }
        const info = scene.info();
        dbg.p = p;
        dbg.calls = info.calls;
        dbg.tris = info.triangles;
        dbg.dpr = info.dpr;
      }

      const moving = p !== target || (L.lit && light < 1) || tilting;
      // In debug the loop keeps running so fps can be sampled.
      if (moving || debug) kick();
    }

    function kick() {
      if (!raf && ready && !disposed && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    }
    kickRef.current = kick;

    scene.ready.then(
      () => {
        if (disposed) return;
        ready = true;
        canvas.classList.add(styles.ready);
        dbg.readyMs = Math.round(performance.now());
        if (debug) {
          dbg.render = (rp: number, light = 1) => scene.render(clamp01(rp), light);
          (window as unknown as { __seam: Debug }).__seam = dbg;
        }
        kick();
        live.current.onReady?.();
      },
      (err) => {
        if (!disposed) live.current.onError?.(err);
      },
    );

    return () => {
      disposed = true;
      kickRef.current = () => {};
      cancelAnimationFrame(raf);
      unsub?.();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", onBlur);
      sceneRef.current = null;
      scene.dispose();
    };
  }, [quality, textureBase, maxDpr, pixelBudget, debug]);

  return <canvas ref={canvasRef} className={[styles.canvas, className].filter(Boolean).join(" ")} aria-hidden />;
}
