"use client";

import { useEffect } from "react";

/**
 * Feeds the pointer position to whichever `[data-glow]` element is under it,
 * as `--glow-x` / `--glow-y` in pixels relative to that element.
 *
 * It renders nothing and animates nothing: the spotlight itself is a CSS
 * gradient in `globals.css` that reads those two properties. One passive
 * listener on the document serves every card on the page, so server-rendered
 * cards opt in with an attribute instead of becoming Client Components.
 *
 * Only fine pointers that can hover take part. Touch screens never attach the
 * listener, and the gradient's fallback position keeps the static look.
 */
export function PointerGlow() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    let frame = 0;
    let lastEvent: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      const event = lastEvent;
      if (!event) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const surface = target.closest<HTMLElement>("[data-glow]");
      if (!surface) return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
      surface.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
    };

    const onPointerMove = (event: PointerEvent) => {
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
