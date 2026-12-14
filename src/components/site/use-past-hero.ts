"use client";

import { useEffect, useState } from "react";

/**
 * Whether the hero (#hero, including its pin track) has scrolled up past `offset` px from the top.
 * Pages without a hero count as past it. False on the server and during hydration.
 */
export function usePastHero(offset = 72) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const hero = document.getElementById("hero");
      setPast(hero ? hero.getBoundingClientRect().bottom <= offset : true);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [offset]);
  return past;
}

/**
 * Whether hero content is moving under the header: the hero's pin ([data-hero-track]) has released
 * (its bottom has risen above the viewport's), or with no pin the page has left the top. The header
 * frosts over the stage then, so the title, caption and proofs never run under a clear header.
 */
export function useHeroMoving() {
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const track = document.querySelector<HTMLElement>("[data-hero-track]");
      setMoving(track ? track.getBoundingClientRect().bottom < window.innerHeight - 1 : false);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return moving;
}

export type ScrollDir = "up" | "down" | null;

/**
 * Which way the reader is scrolling, for the compact chrome (the header and the phone bottom bar).
 * `dir` turns to "down" or "up" once the page has travelled `threshold` px that way without turning
 * back, so Lenis' easing tail and a finger's jitter do not flip it. `idle` is true once the page has
 * rested for `idleMs`; `top` while the page is within `topZone` px of the top. One rAF-batched scroll
 * listener; state changes only when a value changes.
 */
export function useScrollIntent({ threshold = 12, idleMs = 700, topZone = 72 } = {}) {
  const [dir, setDir] = useState<ScrollDir>(null);
  const [idle, setIdle] = useState(true);
  const [top, setTop] = useState(true);
  useEffect(() => {
    let raf = 0;
    let timer = 0;
    let last = window.scrollY;
    let travel = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const dy = y - last;
      last = y;
      setTop(y <= topZone);
      if (dy === 0) return;
      if (Math.sign(dy) !== Math.sign(travel)) travel = 0;
      travel += dy;
      if (travel > threshold) setDir("down");
      else if (travel < -threshold) setDir("up");
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), idleMs);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [threshold, idleMs, topZone]);
  return { dir, idle, top };
}

/** Whether an element with this id is in the viewport (any part). */
export function useInViewById(id: string) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [id]);
  return inView;
}
