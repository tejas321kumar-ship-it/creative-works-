"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Page-level motion: fades sections in as they enter the viewport,
// and pauses autoplaying video for visitors who prefer reduced motion.
// Sections that React mounts later (re-renders, live reload) are picked up too, so nothing stays hidden.
export default function Effects() {
  const path = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pending = () => [...document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)")];

    if (reduce || !("IntersectionObserver" in window)) {
      const showAll = () => pending().forEach((el) => el.classList.add("in"));
      showAll();
      if (reduce) document.querySelectorAll<HTMLVideoElement>("video[autoplay]").forEach((v) => v.pause());
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const watched = new WeakSet<Element>();
    const observeNew = () =>
      pending().forEach((el) => {
        if (!watched.has(el)) {
          watched.add(el);
          io.observe(el);
        }
      });
    observeNew();
    const mo = new MutationObserver(observeNew);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [path]);

  return null;
}
