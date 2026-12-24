import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Envelope } from "@/components/art/contact";
import { SAND } from "@/components/art/kit";
import { FoldWithParcel, FullShelf, PiggyBank, Postbox } from "@/components/art/office";
import { Bit, Glow } from "@/components/art/people";
import { Edge } from "@/components/art/scenery";
import { Seesaw } from "@/components/art/seller";
import { Burst } from "@/components/art/till";
import { QuickAnswers } from "@/components/shared/quick-answers";
import { Reveal } from "@/components/shared/reveal";
import { container, SectionHeading } from "@/components/shared/section";
import { Seen } from "@/components/shared/seen";
import { Button } from "@/components/ui/button";
import { sellerAnswers } from "@/lib/answers";
import { cn } from "@/lib/utils";
import { YourShare } from "./your-share";

const VIOLET = "#a19ed8";
const ORANGE = "#ffa679";

/* ---------- The money ---------- */

/** Nine coins weigh more than one. Bit, on our side, has to look up. */
export function NineForYou() {
  return (
    <section style={{ background: VIOLET }} className="day relative overflow-x-clip">
      <div className="bg-paper">
        <Edge under={VIOLET} className="-mb-px" />
      </div>
      <Reveal className={cn(container, "relative pt-4 sm:pt-6")}>
        <SectionHeading title="Nine coins for you, one for us" text="That's the whole deal. Move the sliders and see." className="mb-9 sm:mb-12" />
        <div className="grid items-end gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="lg:pb-16">
            <YourShare />
          </div>
          <Seen className="relative z-10 mx-auto -mb-6 w-full max-w-3xl sm:-mb-14">
            <Seesaw className="block w-full" />
            <Bit className="absolute right-[3%] -bottom-1 w-[23%]" />
          </Seen>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- The comic ---------- */

interface PanelProps {
  title: string;
  text: string;
  color: string;
  className?: string;
  children: ReactNode;
}

const Panel = ({ title, text, color, className, children }: PanelProps) => (
  <li className={cn("group sticker relative flex flex-col overflow-hidden rounded-2xl bg-[#fffdf6] transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] hover:rotate-0", className)}>
    <div aria-hidden className="relative h-64 overflow-hidden border-b-[3px] border-char sm:h-80" style={{ background: `radial-gradient(#ffffff66 22%, transparent 24%) 0 0 / 18px 18px, ${color}` }}>
      <div className="absolute inset-x-0 bottom-0 h-11 border-t-[3px] border-char bg-linear-to-b from-[#cbdc5d] to-[#8aa833]" />
      {children}
    </div>
    <h3 className="absolute top-3 left-3 rounded-lg border-[2.5px] border-char bg-[#ffc85c] px-3 py-1 font-groovy text-xl tracking-normal sm:top-4 sm:left-4 sm:text-2xl">{title}</h3>
    <p className="px-5 py-4 text-lg leading-snug font-medium sm:px-6 sm:py-5">{text}</p>
  </li>
);

/** Three pictures of a comic: the plan goes out, the shelves get filled, the first coin falls. */
export function OpeningComic() {
  return (
    <section style={{ background: ORANGE }} className="day relative overflow-x-clip">
      <div style={{ background: VIOLET }}>
        <Edge under={ORANGE} flip className="-mb-px" />
      </div>
      <Reveal className={cn(container, "relative pt-4 pb-8 sm:pt-6 sm:pb-12")}>
        <SectionHeading title="From plan to first sale" text="It takes three pictures to tell." className="mb-9 sm:mb-12" />
        <ol className="grid gap-6 lg:grid-cols-[1fr_1.18fr_1fr] lg:gap-7">
          <Panel title="You send the plan" text="Tell us what you make. A person reads every plan, usually within two working days." color="#a9c9ec" className="lg:-rotate-1">
            <Glow className="absolute bottom-3 left-[7%] h-40 w-auto sm:h-50" />
            <Postbox className="absolute right-[2%] bottom-4 h-34 w-auto sm:h-42" />
            <Envelope className="absolute top-[26%] left-[47%] w-18 -rotate-12 sm:w-22 motion-safe:animate-[bob_3.6s_ease-in-out_infinite]" />
          </Panel>
          <Panel title="You fill the shelves" text="Add your files, pictures and a price. We check every product before it goes on sale." color="#eca3bd" className="lg:rotate-1">
            <FullShelf className="absolute right-[2%] bottom-4 h-34 w-auto sm:h-46" />
            <FoldWithParcel className="absolute bottom-2 -left-[3%] h-34 w-auto transition-transform duration-500 group-hover:translate-x-3 sm:h-44" />
            <span className="absolute top-14 right-[5%] grid size-14 rotate-12 place-items-center rounded-full border-[3px] border-char bg-linear-to-br from-[#cbdc5d] to-[#8aa833] sm:top-8 sm:size-17">
              <Check className="size-8 stroke-4 sm:size-10" />
            </span>
          </Panel>
          <Panel title="You sell, day and night" text="Payment and download run by themselves. Every order shows the price, our 10% and your part." color="#ffe1a3" className="lg:-rotate-1">
            <PiggyBank className="absolute bottom-3 left-[1%] h-36 w-auto sm:h-45" />
            <Bit className="absolute right-[5%] bottom-3 h-36 w-auto sm:h-45" />
            <span className="absolute top-14 left-[45%] grid w-20 rotate-6 place-items-center font-groovy text-xl sm:top-16 sm:w-25 sm:text-2xl">
              <Burst className="col-start-1 row-start-1 w-full" />
              <span className="relative col-start-1 row-start-1 text-[#fff8ec] [text-shadow:0_2px_0_var(--char)]">Ding!</span>
            </span>
          </Panel>
        </ol>
      </Reveal>
    </section>
  );
}

/* ---------- The questions ---------- */

const yes = ["Work you made, or have the right to sell", "Files that open, and match what the page says", "Pictures that show what's really inside", "A link to more of your work, if you have one"];

export function BeforeYouOpen() {
  return (
    <section className="day relative overflow-x-clip bg-paper">
      <div style={{ background: ORANGE }}>
        <Edge under={SAND} className="-mb-px" />
      </div>
      <Reveal className={cn(container, "grid items-start gap-x-14 gap-y-12 pt-6 pb-16 sm:pb-24 lg:grid-cols-[1fr_1.25fr]")}>
        <div className="lg:sticky lg:top-28">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.035em]">What gets a yes</h2>
          <ul className="mt-6 grid gap-3.5 sm:mt-8">
            {yes.map((line) => (
              <li key={line} className="flex items-start gap-3.5 text-lg leading-snug font-medium">
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border-[2.5px] border-char bg-linear-to-br from-[#cbdc5d] to-[#8aa833]">
                  <Check className="size-4.5 stroke-4" />
                </span>
                <span className="pt-0.5">{line}</span>
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8">
            <a href="#plan">Go to my plan</a>
          </Button>
        </div>
        <div>
          <h2 className="mb-6 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.035em] sm:mb-8">Good to know</h2>
          <QuickAnswers items={sellerAnswers} />
        </div>
      </Reveal>
    </section>
  );
}
