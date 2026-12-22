import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export const container = "mx-auto w-full max-w-[84rem] px-5 sm:px-8";

/** Every section on public pages uses this heading, so they all match. */
export function SectionHeading({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-2xl">
        <h2 className="text-3xl leading-[1.1] font-extrabold sm:text-[2.6rem]">{title}</h2>
        {text && <p className="mt-3 text-lg text-dim">{text}</p>}
      </div>
      {action}
    </div>
  );
}

interface SectionProps {
  title?: string;
  text?: string;
  action?: ReactNode;
  tinted?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({ title, text, action, tinted, className, children }: SectionProps) {
  return (
    <section className={cn("py-16 sm:py-24", tinted && "bg-soft", className)}>
      <Reveal className={container}>
        {title && <SectionHeading title={title} text={text} action={action} />}
        {children}
      </Reveal>
    </section>
  );
}
