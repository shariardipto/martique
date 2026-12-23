import type { ReactNode } from "react";
import { SAND } from "@/components/art/kit";
import { Edge } from "@/components/art/scenery";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export const container = "mx-auto w-full max-w-[84rem] px-5 sm:px-8";

interface HeadingProps {
  title: string;
  text?: string;
  action?: ReactNode;
  className?: string;
}

/** Every section on public pages uses this heading, so they all match: big, in the middle, one line of text, one button. */
export function SectionHeading({ title, text, action, className }: HeadingProps) {
  return (
    <div className={cn("relative mx-auto mb-12 flex max-w-4xl flex-col items-center text-center sm:mb-16", className)}>
      <h2 className="text-[clamp(2.3rem,5.6vw,5.4rem)] leading-[1.02] font-bold tracking-[-0.035em]">{title}</h2>
      {text && <p className="mt-4 max-w-xl text-lg font-medium sm:text-xl">{text}</p>}
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}

interface SectionProps extends Partial<HeadingProps> {
  tinted?: boolean;
  children: ReactNode;
}

export function Section({ title, text, action, tinted, className, children }: SectionProps) {
  return (
    <section className={cn("relative overflow-x-clip", !tinted && "py-16 sm:py-24", className)}>
      {tinted && <Edge under="var(--soft)" className="-mb-px" />}
      <div className={cn(tinted && "bg-soft pt-8 pb-10")}>
        <Reveal className={container}>
          {title && <SectionHeading title={title} text={text} action={action} />}
          {children}
        </Reveal>
      </div>
      {tinted && (
        <div className="-mt-px bg-soft">
          <Edge under={SAND} flip />
        </div>
      )}
    </section>
  );
}
