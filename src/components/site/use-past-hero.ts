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
