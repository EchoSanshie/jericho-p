"use client";

import { useCallback } from "react";
import type { MouseEvent } from "react";

/**
 * Tracks the cursor inside an element and exposes it to CSS as
 * `--glow-x` / `--glow-y` / `--glow-opacity` so a radial gold light can
 * follow the pointer. Pair with the `.cursor-glow` utility in globals.css.
 */
export function useCursorGlow<T extends HTMLElement = HTMLDivElement>() {
  const onMouseMove = useCallback((event: MouseEvent<T>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();

    element.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
    element.style.setProperty("--glow-opacity", "1");
  }, []);

  const onMouseLeave = useCallback((event: MouseEvent<T>) => {
    event.currentTarget.style.setProperty("--glow-opacity", "0");
  }, []);

  return { onMouseMove, onMouseLeave };
}
