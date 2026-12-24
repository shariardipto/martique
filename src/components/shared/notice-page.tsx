import type { ReactNode } from "react";
import { SideStars, Stars } from "@/components/art/scenery";

interface NoticeProps {
  title: string;
  text: string;
  art: ReactNode;
  /** Above the drawing. */
  above?: ReactNode;
  children: ReactNode;
}

/** Full-page messages: not found, no access, payment results. */
export function NoticePage({ title, text, art, above, children }: NoticeProps) {
  return (
    <section className="relative grid min-h-[78svh] place-items-center overflow-hidden night bg-stage px-5 py-14">
      {/* On phones the stars keep to the sides, so none sits on the words. */}
      <Stars clear className="hidden sm:block" />
      <div aria-hidden className="absolute inset-0 sm:hidden">
        <SideStars />
      </div>
      <div className="relative w-full max-w-2xl text-center">
        {above}
        <div className="mx-auto flex h-60 justify-center *:h-full *:w-auto">{art}</div>
        <h1 className="mt-6 text-5xl leading-[0.98] sm:text-7xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-balance [overflow-wrap:anywhere]">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}
