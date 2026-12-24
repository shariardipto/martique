"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** While developing, React compares every element with the server's HTML and reports each extra mark. So there the marks wait until it is surely done. */
const HOLD = process.env.NODE_ENV === "development" ? 6000 : 0;

/** Smooth wheel scrolling for public pages. Touch devices keep their own scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: true });
    // Runs only while the page glides. Left on, it would make the browser build a new frame all the time, also when nothing moves.
    let frame = 0;
    const step = (time: number) => {
      lenis.raf(time);
      frame = lenis.isScrolling === "smooth" ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (frame) return;
      lenis.time = 0;
      frame = requestAnimationFrame(step);
    };
    lenis.on("virtual-scroll", wake);
    addEventListener("click", wake);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("click", wake);
      lenis.destroy();
    };
  }, []);
  // Drawings only move while their part of the page is near the window. Saves battery, and a rainbow draws itself when you reach it.
  useEffect(() => {
    const main = document.getElementById("content");
    if (!main) return;
    const near = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) target.toggleAttribute("data-away", !isIntersecting);
      },
      { rootMargin: "10% 0px" },
    );
    const watch = () => {
      near.disconnect();
      for (const part of [...main.children, document.querySelector("footer")]) if (part) near.observe(part);
    };
    const changes = new MutationObserver(watch);
    const start = setTimeout(() => {
      watch();
      changes.observe(main, { childList: true });
    }, HOLD);
    return () => {
      clearTimeout(start);
      near.disconnect();
      changes.disconnect();
    };
  }, []);

  return null;
}
