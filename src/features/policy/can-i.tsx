"use client";

import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { TrafficLight, type Light } from "@/components/art/policy";
import { cn } from "@/lib/utils";

/** `part`: where the long text below says it. They have to say the same, so change both together. */
const asks: { ask: string; light: Light; answer: string; part: string }[] = [
  { ask: "use it in my own project?", light: "yes", answer: "That's what it's for.", part: "buying" },
  { ask: "use it for a client?", light: "yes", answer: "Projects for your clients are fine too.", part: "buying" },
  { ask: "download it again?", light: "yes", answer: "It stays in Downloads on your dashboard, also when it's no longer for sale.", part: "buying" },
  { ask: "sell the file to others?", light: "no", answer: "You buy a licence to use it. The work still belongs to its creator.", part: "buying" },
  { ask: "give it to a friend?", light: "no", answer: "The file is only for you. Send your friend the page of the product.", part: "buying" },
  { ask: "get my money back?", light: "maybe", answer: "Only if the file is broken, or isn't what the page described. Tell us within 14 days.", part: "refunds" },
  { ask: "sell my own work here?", light: "maybe", answer: "Once we've said yes to your shop. You need to have made it, or have the right to sell it.", part: "selling" },
  { ask: "review what I bought?", light: "yes", answer: "Once for every product. You can change your review, or delete it.", part: "reviews" },
];
const words: Record<Light, string> = { yes: "Yes!", maybe: "It depends", no: "No" };

/** Pick a question, and the traffic light answers. */
export function CanI() {
  const [at, setAt] = useState(0);
  return (
    <div className="mx-auto grid max-w-[68rem] grid-cols-[clamp(4.4rem,23vw,6rem)_1fr] items-end gap-x-4 gap-y-7 sm:grid-cols-[9rem_1fr] sm:gap-x-8 lg:grid-cols-[13rem_1.05fr_1fr] lg:gap-x-9">
      <TrafficLight light={asks[at]!.light} className="w-full" />
      <div aria-live="polite" className="sticker relative grid min-h-46 content-center self-center rounded-3xl bg-[#fffaf0] p-[clamp(0.85rem,4.4vw,1.125rem)] sm:min-h-64 sm:p-7">
        {/* The tail of the balloon */}
        <svg viewBox="0 0 30 34" aria-hidden className="absolute top-1/2 -left-[27px] w-[30px] -translate-y-1/2 fill-[#fffaf0]">
          <path d="M30 3Q12 14 2 17q12 4 28 14" stroke="var(--outline)" strokeWidth={3} strokeLinejoin="round" />
        </svg>
        {/* All answers lie on top of each other, so the balloon always has the size of the longest and the questions stay where they are. */}
        {asks.map(({ ask, light, answer, part }, i) => (
          <div key={ask} className={cn("self-center [grid-area:1/1]", i === at ? "animate-in duration-300 fade-in zoom-in-95" : "invisible")}>
            <p className="font-groovy text-[clamp(1.9rem,9vw,2.6rem)] leading-none sm:text-6xl">{words[light]}</p>
            <p className="mt-2.5 text-[clamp(0.95rem,4.4vw,1.0625rem)] leading-snug sm:mt-4 sm:text-xl sm:leading-snug">{answer}</p>
            <a href={`#${part}`} className="mt-3 inline-flex items-center gap-1.5 py-1 font-semibold whitespace-nowrap">
              <span className="brush">Read that part</span> <ArrowDown aria-hidden className="size-4 stroke-3" />
            </a>
          </div>
        ))}
      </div>
      <fieldset className="col-span-full grid grid-cols-2 gap-2 sm:gap-2.5 lg:col-span-1 lg:grid-cols-1 lg:self-center">
        <legend className="mb-3 font-groovy text-3xl sm:text-4xl">Can I…</legend>
        {asks.map(({ ask }, i) => (
          <label
            key={ask}
            className={cn(
              "relative flex min-h-13 cursor-pointer items-center rounded-2xl border-[2.5px] border-outline bg-[#fffaf0] px-3 py-1.5 text-[0.95rem] leading-tight font-bold transition-[background-color,translate] select-none hover:bg-[#ffefc4] has-checked:bg-[#ffc85c] has-focus-visible:ring-3 has-focus-visible:ring-ring/50 sm:min-h-12 sm:rounded-full sm:px-5 sm:text-lg sm:leading-tight lg:has-checked:-translate-x-3",
            )}
          >
            <input type="radio" name="ask" checked={at === i} onChange={() => setAt(i)} className="absolute inset-0 cursor-pointer opacity-0" />
            {ask}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
