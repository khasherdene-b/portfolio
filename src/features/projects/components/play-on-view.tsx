"use client";

import { type ReactNode, useEffect, useRef } from "react";

interface PlayOnViewProps {
  children: ReactNode;
  className?: string;
}

/**
 * Wraps a project card. Mouse users play a cover by hovering it; on touch
 * screens there is no hover, so the cover plays while the card is mostly
 * on screen (sets `data-active`, read by the `play:` variant).
 */
export function PlayOnView({ children, className }: PlayOnViewProps) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) el.dataset.active = "";
        else delete el.dataset.active;
      },
      { threshold: 0.65 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li ref={ref} className={className}>
      {children}
    </li>
  );
}
