"use client";

import { useEffect } from "react";
import { restParts } from "@/lib/rest-parts";

/** Smooth wheel scrolling for public pages, fetched once the page is there. Touch devices keep their own scrolling. */
async function glide() {
  const { default: Lenis } = await import("lenis");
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
}

export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gliding = glide();
    return () => void gliding.then((stop) => stop());
  }, []);
  useEffect(() => {
    const main = document.getElementById("content");
    return main ? restParts(main) : undefined;
  }, []);
  return null;
}
