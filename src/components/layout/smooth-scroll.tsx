"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** React leaves a note on every element it has taken over from the server's HTML. */
const awake = (element: Element) => Object.keys(element).some((key) => key.startsWith("__react"));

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
    // Seen awake once before: React sometimes starts over with a part, and then it still has to look untouched.
    const settled = new WeakSet<Element>();
    let tries = 0;
    let later = 0;
    const near = new IntersectionObserver(
      (entries) => {
        // The parts of a page wake up one after the other. Until then they have to stay exactly as the server sent them.
        let asleep = false;
        for (const { target, isIntersecting } of entries) {
          if (settled.has(target)) target.toggleAttribute("data-away", !isIntersecting);
          else {
            asleep = true;
            if (awake(target)) settled.add(target);
          }
        }
        if (!asleep || tries++ > 40) return;
        clearTimeout(later);
        later = window.setTimeout(watch, 250);
      },
      { rootMargin: "10% 0px" },
    );
    function watch() {
      near.disconnect();
      for (const part of [...main!.children, document.querySelector("footer")]) if (part) near.observe(part);
    }
    watch();
    const changes = new MutationObserver(watch);
    changes.observe(main, { childList: true });
    return () => {
      clearTimeout(later);
      near.disconnect();
      changes.disconnect();
    };
  }, []);

  return null;
}
