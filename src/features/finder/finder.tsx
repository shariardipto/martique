"use client";

import { ClipboardList, Languages, Lock, MousePointerClick, Store, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SAND } from "@/components/art/kit";
import { Edge, SideStars } from "@/components/art/scenery";
import { Clip } from "@/components/art/seller";
import { Reveal } from "@/components/shared/reveal";
import { container } from "@/components/shared/section";
import { cn } from "@/lib/utils";
import { Desk } from "./desk";
import { IdeaMachine } from "./idea-machine";
import { Picks } from "./picks";
import { useTube } from "./use-tube";

/** Tube at its desk, with the answer below it, as a part of another page. `children` is the title next to Tube. */
export function Finder({ children }: { children: ReactNode }) {
  const talk = useTube(false);
  return (
    <div>
      <Desk talk={talk}>{children}</Desk>
      <Picks talk={talk} className="mt-14" />
    </div>
  );
}

const facts: { Icon: LucideIcon; title: string; text: ReactNode }[] = [
  { Icon: Store, title: "Only from our shelves", text: "Tube can't invent a product. When nothing fits, it says so." },
  { Icon: ClipboardList, title: "Up to six picks", text: "With a reason for each one, and the best match first." },
  { Icon: Languages, title: "Any language", text: "Ask in yours, and Tube tries to answer in it." },
  { Icon: MousePointerClick, title: "You decide", text: "Tube is a robot and can be wrong, so read the page of a product before you buy." },
  {
    Icon: Lock,
    title: "Keep secrets to yourself",
    text: (
      <>
        What you type goes to an AI service, without your name. Leave out private things.{" "}
        <Link href="/privacy#helpers" className="font-semibold whitespace-nowrap text-ink underline underline-offset-4">
          Who helps us
        </Link>
      </>
    ),
  },
];

/** The finder page: the desk at night, the picks on paper, and a machine for somebody without an idea. */
export function FinderPage() {
  const talk = useTube(true);
  return (
    <>
      <section className="night relative overflow-hidden bg-stage pt-6">
        <SideStars />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-6 sm:px-8">
          <Desk talk={talk}>
            <h1 className="text-[clamp(2.7rem,5.4vw,4.8rem)] leading-[0.98]">What are you making?</h1>
            <p className="mt-4 max-w-lg text-lg text-balance">Tell our AI assistant about it. It only suggests products that are really in the shop.</p>
          </Desk>
        </div>
        <Edge under={SAND} className="-mb-px lg:h-[9vw]" />
      </section>
      <section className="relative overflow-x-clip pb-20">
        <div className={container}>
          <Picks talk={talk} className="mx-auto max-w-6xl pt-6 pb-20 sm:pb-28" />
          <Reveal>
            <h2 className="mx-auto max-w-3xl pt-6 text-center text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1.03] font-bold tracking-[-0.03em] text-balance">No idea what to type? Spin for one.</h2>
            <div className="mt-9 grid items-start gap-x-32 gap-y-14 sm:mt-12 xl:grid-cols-[1fr_23rem]">
              <IdeaMachine
                waiting={talk.waiting}
                onAsk={(request) => {
                  talk.send(request);
                  talk.field.current?.closest("form")?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
              />
              <div className="sticker relative rounded-3xl bg-[#fffaf0] px-5 pt-10 pb-6 max-xl:mx-auto max-xl:max-w-3xl sm:px-7 xl:mt-14 xl:rotate-1">
                <Clip className="absolute -top-7 left-1/2 w-28 -translate-x-1/2" />
                <h3 className="text-center text-2xl font-bold">Good to know</h3>
                <ul className="mt-5 grid gap-x-8 gap-y-4.5 sm:max-xl:grid-cols-2">
                  {facts.map(({ Icon, title, text }, i) => (
                    <li key={title} className="flex gap-3.5">
                      <span className={cn("mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border-[2.5px] border-outline", ["bg-[#ffc85c]", "bg-[#eca3bd]", "bg-[#cbdc5d]", "bg-[#a19ed8]", "bg-[#ffb07c]"][i])}>
                        <Icon aria-hidden className="size-4.5 stroke-[2.6]" />
                      </span>
                      <div className="min-w-0">
                        <p className="leading-snug font-bold">{title}</p>
                        <p className="mt-0.5 text-[0.95rem] leading-snug text-dim">{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
