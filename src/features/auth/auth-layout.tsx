import type { ReactNode } from "react";
import { Awning } from "@/components/art/door";
import { INK, SAND, Star } from "@/components/art/kit";
import { Ribbon } from "@/components/art/ribbon";
import { SideStars } from "@/components/art/scenery";
import { container } from "@/components/shared/section";
import { cn } from "@/lib/utils";

interface AuthLayoutProps {
  title: string;
  text: string;
  /** What is on the board over the door, before and after you are in. */
  sign: string;
  open: string;
  /** The friend at the door. It answers to the form, see art/door.tsx. */
  art: ReactNode;
  /** More things on the road, on computers. */
  extra?: ReactNode;
  children: ReactNode;
}

/** Around the title, never behind it. */
const stars: [left: number, top: string, size: number, color: string][] = [
  [17, "1.6rem", 20, "#8f8bc8"],
  [37, "2.4rem", 28, SAND],
  [54, "9rem", 20, "#ff8455"],
  [47, "12.5rem", 24, SAND],
  [9, "25rem", 24, SAND],
  [57, "19rem", 18, "#8f8bc8"],
];

/** The rainbow is a road through the night. It leads to the door of the shop, and the form is in that door. */
export function AuthLayout({ title, text, sign, open, art, extra, children }: AuthLayoutProps) {
  return (
    <section className="night relative overflow-hidden bg-stage">
      <SideStars />
      {stars.map(([left, top, size, color], i) => (
        <svg key={left} viewBox="-15 -15 30 30" aria-hidden className="pointer-events-none absolute hidden xl:block" style={{ left: `${left}%`, top, width: size, animation: `glimmer 5s ${-i * 0.9}s ease-in-out infinite` }}>
          <Star x={0} y={0} r={14} color={color} still />
        </svg>
      ))}
      {/* Always the same size, measured from the bottom, so everybody stands on it. */}
      <svg viewBox="0 0 1440 860" aria-hidden fill="none" stroke={INK} strokeWidth={3} className="pointer-events-none absolute bottom-0 left-1/2 h-[25rem] w-auto max-w-none -translate-x-1/2 overflow-visible lg:h-[53.75rem]">
        <Ribbon id="road" width={34} shade={[0, 760, 1440, 200]} track={[[-900, 728], [1130, 728, 260], [1900, -200]]} />
      </svg>
      <div className={cn(container, "relative grid min-h-[70svh] gap-x-16 pt-6 pb-[4.6rem] max-lg:content-end lg:min-h-[max(51.5rem,70svh)] lg:grid-cols-[1fr_30rem] lg:pt-10 lg:pb-[10.6rem]")}>
        <div className="max-lg:max-w-[62%] max-lg:pb-7 sm:max-lg:mx-auto sm:max-lg:w-full sm:max-lg:max-w-md lg:pt-14">
          <h1 className="max-w-[9em] text-[clamp(1.85rem,9.2vw,3rem)] leading-[0.98] lg:text-6xl xl:text-7xl">{title}</h1>
          <p className="mt-3 max-w-sm font-medium max-lg:max-w-[min(14rem,51vw)] lg:mt-6 lg:text-xl">{text}</p>
          {extra}
        </div>
        <div className="door relative mx-auto w-full max-w-md self-end lg:max-w-none">
          {art}
          <div className="relative">
            <h2 className="sticker relative mx-2 rounded-t-[1.6rem] rounded-b-lg bg-[linear-gradient(160deg,#837fc6,#5a57ab)] px-4 pt-4 pb-5 text-center font-groovy text-[clamp(1.25rem,6.6vw,1.9rem)] tracking-normal whitespace-nowrap text-[#fff8ec] before:absolute before:inset-1.5 before:rounded-t-[1.1rem] before:rounded-b-sm before:border-[3px] before:border-dotted before:border-[#ffc85c] sm:text-4xl">
              <span className="inside:invisible">{sign}</span>
              <span aria-hidden className="invisible absolute inset-x-0 text-center inside:visible">
                {open}
              </span>
            </h2>
            <Awning className="relative z-1 -mt-2 -ml-[3%] h-auto w-[106%]" />
            <div className="day -mt-6 border-x-[3px] border-outline bg-paper px-5 pt-12 pb-7 text-ink shadow-[-5px_0_0_var(--outline)] sm:px-7 lg:-mt-8 lg:pt-14">{children}</div>
            <div className="sticker relative -mx-3 h-7 rounded-lg bg-[#e9b878]" />
          </div>
        </div>
      </div>
    </section>
  );
}
