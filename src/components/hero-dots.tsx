"use client";

import { useEffect, useRef } from "react";

// Dot pattern. The dots near the mouse light up in coral.
export default function HeroDots() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dots = ref.current;
    const section = dots?.parentElement;
    if (!dots || !section) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = section.getBoundingClientRect();
      dots.style.setProperty("--x", `${event.clientX - box.left}px`);
      dots.style.setProperty("--y", `${event.clientY - box.top}px`);
      dots.dataset.active = "true";
    };
    const onLeave = () => delete dots.dataset.active;

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="group absolute inset-0">
      <div className="hero-dots absolute inset-0" />
      <div className="hero-dots-lit absolute inset-0 opacity-0 transition-opacity duration-500 group-data-active:opacity-100" />
    </div>
  );
}
