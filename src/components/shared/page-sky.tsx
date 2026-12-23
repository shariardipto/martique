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

/** The top of every page: night sky, a rainbow in the colour of the page, a big title, and a hill into the paper below. */
export function PageSky({ title, children, art, className }: PageSkyProps) {
  return (
    <section className="night relative overflow-hidden bg-stage">
      <SideStars />
      <Stars className="left-[62%] hidden w-[38%] lg:block" />
      <svg viewBox="0 0 900 460" aria-hidden fill="none" stroke={INK} strokeWidth={3} className="pointer-events-none absolute -top-2 -right-16 xl:-right-20 hidden h-[30rem] opacity-95 lg:block">
        <Ribbon id="page" width={[28, 24]} shade={[260, 0, 900, 420]} points={[[290, -110], [340, 40], [440, 140], [560, 152], [650, 84], [700, 0], [768, -44], [842, -8], [866, 86], [828, 190], [800, 290], [826, 390], [900, 480]]} />
      </svg>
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
