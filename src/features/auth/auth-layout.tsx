import type { ReactNode } from "react";
import { INK } from "@/components/art/kit";
import { Ribbon } from "@/components/art/ribbon";
import { SideStars, Stars } from "@/components/art/scenery";
import { container } from "@/components/shared/section";
import { cn } from "@/lib/utils";

interface AuthLayoutProps {
  title: string;
  text: string;
  /** The one who welcomes you, on computers. */
  art: ReactNode;
  children: ReactNode;
}

/** One night scene: a friend with a few words on the left, the form on a card on the right, a rainbow behind both. */
export function AuthLayout({ title, text, art, children }: AuthLayoutProps) {
  return (
    <section className="night relative overflow-hidden bg-stage">
      <SideStars />
      <Stars className="hidden w-1/2 lg:block" />
      <svg viewBox="0 0 1440 860" aria-hidden fill="none" stroke={INK} strokeWidth={3} preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full">
        <Ribbon
          id="door"
          width={[44, 32]}
          shade={[0, 800, 1440, 100]}
          points={[[-160, 700], [0, 756], [200, 770], [400, 742], [600, 690], [780, 620], [900, 520], [960, 400], [1030, 280], [1150, 200], [1300, 190], [1420, 250], [1560, 330]]}
        />
      </svg>
      <div className={cn(container, "relative grid items-center gap-x-16 gap-y-8 pt-8 pb-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1fr_30rem] lg:pb-24")}>
        <div className="lg:-translate-y-16">
          <div className="mb-6 hidden h-56 *:h-full *:w-auto lg:flex">{art}</div>
          <h1 className="text-5xl leading-[0.98] sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-sm text-lg font-medium">{text}</p>
        </div>
        <div className="day sticker mx-auto w-full max-w-md rounded-[2rem] bg-paper p-6 text-ink sm:p-9 lg:max-w-none">{children}</div>
      </div>
    </section>
  );
}
