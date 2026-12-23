"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { container } from "@/components/shared/section";
import { huedStyle } from "@/features/products/product-card";
import { cn } from "@/lib/utils";

const StoryScene = dynamic(() => import("@/components/three/story"), { ssr: false });

const hues = [195, 285, 150];

/** Large screens: the page holds still while the steps play out in 3D as you scroll. */
export function Story({ steps }: { steps: { title: string; text: string }[] }) {
  const section = useRef<HTMLElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  // Hidden on small screens, so the 3D code is never downloaded there.
  const near = useInView(section, { once: true, margin: "500px 0px" });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress: value }) => {
        progress.current = value;
        if (line.current) line.current.style.transform = `scaleY(${value})`;
        setActive(value < 0.35 ? 0 : value < 0.69 ? 1 : 2);
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <section ref={section} style={huedStyle(hues[active]!)} className="hued relative hidden h-[380vh] night sky bg-stage lg:block motion-reduce:lg:hidden">
      <div className="sticky top-0 h-dvh overflow-hidden">
        {near && <StoryScene progress={progress} className="absolute inset-y-0 right-0 w-[68%]" />}
        <div className={cn(container, "relative flex h-full flex-col justify-center")}>
          <h2 className="text-[2.6rem] leading-[1.1] font-extrabold">How it works</h2>
          <div className="relative mt-12 max-w-sm pl-8">
            <span className="absolute inset-y-0 left-0 w-1 rounded-full bg-ink/15" aria-hidden />
            <span ref={line} style={{ transform: "scaleY(0)" }} className="absolute inset-y-0 left-0 w-1 origin-top rounded-full bg-ink" aria-hidden />
            <ol className="grid gap-7">
              {steps.map(({ title, text }, index) => (
                <li key={title} aria-current={index === active ? "step" : undefined}>
                  <h3 className={cn("text-4xl font-extrabold transition-opacity duration-500", index !== active && "opacity-55")}>{title}</h3>
                  <div className={cn("grid transition-[grid-template-rows,opacity] duration-500", index === active ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
                    <p className="overflow-hidden text-lg">
                      <span className="block pt-2">{text}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
