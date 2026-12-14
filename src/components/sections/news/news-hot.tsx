"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/**
 * Which note the desktop picture slot shows (news-slot.tsx), set by the list (news-list.tsx) when a
 * row is hovered or focused. It keeps the last one when the pointer leaves, so the slot never empties.
 */
const NewsHot = createContext<{ shown: number; show: (i: number) => void }>({ shown: 0, show: () => {} });

export function NewsHotProvider({ children }: { children: ReactNode }) {
  const [shown, show] = useState(0);
  return <NewsHot.Provider value={{ shown, show }}>{children}</NewsHot.Provider>;
}

export const useNewsHot = () => useContext(NewsHot);
