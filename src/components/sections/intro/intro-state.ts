"use client";

import { useSyncExternalStore } from "react";

/**
 * Whether the intro has opened onto the hero (or never ran). The source of truth is classes on
 * <html>: `intro` (set before paint by the boot script), `intro-open` (set at the split, 1.1 s, or
 * when the visitor skips; the boot script handles skips even before hydration) and `intro-done`.
 * Every change is announced with a "glb-intro" window event. The hero stage's key light comes up
 * when this turns true.
 */
const EVENT = "glb-intro";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function isIntroOpen() {
  const c = document.documentElement.classList;
  return !c.contains("intro") || c.contains("intro-open");
}

export function openIntro() {
  const c = document.documentElement.classList;
  if (c.contains("intro-open")) return;
  c.add("intro-open");
  window.dispatchEvent(new Event(EVENT));
}

/** The intro is over: later input must not touch the overlay again. */
export function endIntro() {
  openIntro();
  document.documentElement.classList.add("intro-done");
}

/** False on the server and during hydration, then the real value. */
export function useIntroOpen() {
  return useSyncExternalStore(subscribe, isIntroOpen, () => false);
}
