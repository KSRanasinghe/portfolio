"use client";

import { useEffect } from "react";

// Marks each [data-reveal] element with data-in once, when it scrolls into
// view. The slide itself is CSS (see "Slide-up" in globals.css).
export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-in", "");
          observer.unobserve(target);
        }
      },
      // Starts when the element is a little above the bottom of the screen
      { rootMargin: "0px 0px -12% 0px" },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
