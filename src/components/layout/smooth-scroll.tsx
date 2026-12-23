"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Smooth wheel scrolling for public pages. Touch devices keep their own scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  // Drawings only move while their part of the page is near the window. Saves battery, and a rainbow draws itself when you reach it.
  useEffect(() => {
    const main = document.getElementById("content");
    if (!main) return;
    const near = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => target.toggleAttribute("data-away", !isIntersecting)), { rootMargin: "10% 0px" });
    const watch = () => {
      near.disconnect();
      for (const part of [...main.children, document.querySelector("footer")]) if (part) near.observe(part);
    };
    watch();
    const changes = new MutationObserver(watch);
    changes.observe(main, { childList: true });
    return () => {
      near.disconnect();
      changes.disconnect();
    };
  }, []);

  return null;
}
