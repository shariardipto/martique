import type { ReactNode } from "react";
import { INK, SAND } from "@/components/art/kit";
import { Ribbon } from "@/components/art/ribbon";
import { Edge, SideStars, Stars } from "@/components/art/scenery";
import { cn } from "@/lib/utils";
import { container } from "./section";

interface PageSkyProps {
  title: ReactNode;
  children?: ReactNode;
  /** A drawing beside the title on computers. */
  art?: ReactNode;
  className?: string;
}

/** The rainbow in the corner of the sky, on computers. */
export const SkyRibbon = () => (
  <svg viewBox="0 0 900 460" aria-hidden fill="none" stroke={INK} strokeWidth={3} className="pointer-events-none absolute -top-2 -right-16 xl:-right-20 hidden h-[30rem] opacity-95 lg:block">
    <Ribbon id="page" width={25} shade={[260, 0, 900, 420]} track={[[270, -160], [545, 270, 104], [740, -190, 96], [960, 560]]} />
  </svg>
);

/** The top of every page: night sky, a rainbow in the colour of the page, a big title, and a hill into the paper below. */
export function PageSky({ title, children, art, className }: PageSkyProps) {
  return (
    // The strip of paper at the bottom hides a dark line on screens where the height is not a whole number of pixels.
    <section className="night relative overflow-hidden bg-stage" style={{ backgroundImage: `linear-gradient(to top, ${SAND} 3px, transparent 3px)` }}>
      <SideStars />
      <Stars className="left-[62%] hidden w-[38%] lg:block" />
      <SkyRibbon />
      <div className={cn(container, "relative grid items-end gap-x-10 pt-10 sm:pt-16", Boolean(art) && "lg:grid-cols-[1fr_20rem]", className)}>
        <div className="pb-4">
          <h1 className="max-w-4xl text-[clamp(2.7rem,6vw,5.4rem)] leading-[0.98] text-balance">{title}</h1>
          {children}
        </div>
        {art && <div className="relative z-10 -mb-12 hidden lg:block">{art}</div>}
      </div>
      <Edge under={SAND} className="-mb-px sm:h-28 lg:h-[8vw]" />
    </section>
  );
}
