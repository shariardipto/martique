"use client";

import { ChevronDown, ChevronUp, Coffee, Dices, GraduationCap, Leaf, Palette, PartyPopper, PenTool, PiggyBank, Rocket, ShoppingBag, Sparkles, Sprout, Sun, Wallet, Zap, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Lever, MachineHead } from "@/components/art/finder";
import { ProductArt } from "@/components/art/objects";
import { Button } from "@/components/ui/button";
import type { ObjectKind } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface Card {
  /** On the reel. */
  word: string;
  /** In the sentence. */
  says: string;
  art: ObjectKind | LucideIcon;
  color?: string;
}

const reels: { name: string; cards: Card[] }[] = [
  {
    name: "what you need",
    cards: [
      { word: "Website", says: "a website", art: "browser" },
      { word: "Pitch deck", says: "a pitch deck", art: "slides" },
      { word: "App screens", says: "app screens", art: "tiles" },
      { word: "Poster", says: "a poster", art: "poster" },
      { word: "Pictures", says: "pictures", art: "frame" },
      { word: "Good read", says: "a guide to read", art: "book" },
      { word: "Bit of code", says: "a bit of code", art: "brackets" },
    ],
  },
  {
    name: "who it is for",
    cards: [
      { word: "Small café", says: "a small café", art: Coffee, color: "bg-[#ffb07c]" },
      { word: "Online shop", says: "an online shop", art: ShoppingBag, color: "bg-[#eca3bd]" },
      { word: "Freelancer", says: "a freelance designer", art: PenTool, color: "bg-[#ffc85c]" },
      { word: "Finance app", says: "a finance app", art: Wallet, color: "bg-[#cbdc5d]" },
      { word: "Art studio", says: "an art studio", art: Palette, color: "bg-[#a19ed8]" },
      { word: "School work", says: "a school project", art: GraduationCap, color: "bg-[#b3cfee]" },
      { word: "New business", says: "a brand new business", art: Rocket, color: "bg-[#ffb07c]" },
    ],
  },
  {
    name: "how it should be",
    cards: [
      { word: "Warm", says: "warm and friendly", art: Sun, color: "bg-[#ffc85c]" },
      { word: "Calm", says: "calm and clean", art: Leaf, color: "bg-[#cbdc5d]" },
      { word: "Bold", says: "bold and loud", art: Zap, color: "bg-[#ffb07c]" },
      { word: "Playful", says: "playful", art: PartyPopper, color: "bg-[#eca3bd]" },
      { word: "Easy", says: "easy to start with", art: Sprout, color: "bg-[#b3cfee]" },
      { word: "Cheap", says: "low in price", art: PiggyBank, color: "bg-[#a19ed8]" },
    ],
  },
];

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
/** How long one step takes. The last ones are slower and slower. */
const paceOf = (left: number) => [300, 210, 150, 105, 80][left] ?? 62;

/** For somebody who doesn't know what to type: three reels make a request, and Tube gets it. */
export function IdeaMachine({ waiting, onAsk }: { waiting: boolean; onAsk: (request: string) => void }) {
  const [at, setAt] = useState([0, 0, 0]);
  const [spinning, setSpinning] = useState(false);
  const strips = useRef<(HTMLUListElement | null)[]>([]);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  /** Moves one reel by one card. There is an extra card at both ends, so it can go round. */
  const step = (reel: number, from: number, by: 1 | -1, ms: number, easing: string) => {
    const size = reels[reel]!.cards.length;
    const to = (from + by + size) % size;
    setAt((now) => now.map((one, i) => (i === reel ? to : one)));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const y = (card: number) => ({ transform: `translateY(${(-(card + 1) * 100) / (size + 2)}%)` });
      strips.current[reel]?.animate([y(from), y(from + by)], { duration: ms, easing });
    }
    return to;
  };

  const spin = async () => {
    if (spinning) return;
    setSpinning(true);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    await Promise.all(
      at.map(async (start, reel) => {
        let now = start;
        const size = reels[reel]!.cards.length;
        const steps = calm ? 1 + Math.floor(Math.random() * (size - 1)) : 9 + reel * 6 + Math.floor(Math.random() * size);
        for (let left = steps - 1; left >= 0 && alive.current; left--) {
          const ms = paceOf(left);
          now = step(reel, now, 1, ms, left ? "linear" : "cubic-bezier(0.3,1.7,0.5,1)");
          if (!calm) await wait(ms);
        }
      }),
    );
    if (alive.current) setSpinning(false);
  };

  const [need, who, how] = reels.map(({ cards }, i) => cards[at[i]!]!.says);
  const request = `I need ${need} for ${who}. It should be ${how}.`;

  return (
    <div className="relative mx-auto w-full max-w-3xl pt-[clamp(5.4rem,26vw,7.4rem)]">
      <MachineHead on={spinning} className="absolute top-0 left-1/2 h-[calc(clamp(5.4rem,26vw,7.4rem)+3px)] -translate-x-1/2" />
      <button type="button" tabIndex={-1} aria-hidden disabled={spinning} onClick={spin} className="group absolute top-56 left-[calc(100%-3px)] hidden w-17 lg:block">
        <Lever down={spinning} className="w-full" />
      </button>
      <div className="relative rounded-[1.8rem] border-[3px] border-outline bg-[linear-gradient(170deg,#fbbdd3,#e25a87)] p-3 sm:rounded-[2.4rem] sm:p-6">
        <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-5">
          {reels.map(({ name, cards }, reel) => (
            <div key={name} className="grid grid-cols-[1fr_auto] gap-x-2.5 gap-y-1 sm:flex sm:flex-col sm:items-center sm:gap-2.5">
              <Button variant="outline" size="icon" disabled={spinning} aria-label={`Before this one: ${name}`} onClick={() => step(reel, at[reel]!, -1, 320, "cubic-bezier(0.3,1.5,0.5,1)")} className="shadow-none max-sm:col-start-2 max-sm:row-start-1 max-sm:h-10 max-sm:w-13 hover:translate-0 hover:bg-[#ffc85c] hover:shadow-none disabled:opacity-70">
                <ChevronUp className="size-5 stroke-3" />
              </Button>
              <div aria-hidden className="relative h-21 w-full overflow-hidden max-sm:col-start-1 max-sm:row-span-2 max-sm:row-start-1 rounded-2xl border-[3px] border-outline bg-[#fffaf0] sm:h-46 sm:rounded-3xl">
                <ul ref={(element) => void (strips.current[reel] = element)} className="mt-1.5 sm:mt-6" style={{ transform: `translateY(${(-(at[reel]! + 1) * 100) / (cards.length + 2)}%)` }}>
                  {[cards.at(-1)!, ...cards, cards[0]!].map(({ word, art: Drawing, color }, i) => (
                    <li key={i} className="flex h-16 items-center gap-3 pl-3 max-[22rem]:gap-2 max-[22rem]:pl-2 sm:h-32 sm:flex-col sm:justify-center sm:gap-2 sm:pl-0">
                      {typeof Drawing === "string" ? (
                        <ProductArt kind={Drawing} className="h-13 w-16 sm:h-20 sm:w-24" />
                      ) : (
                        <span className={cn("mx-1.5 grid size-13 shrink-0 place-items-center rounded-full border-[2.5px] border-outline sm:mx-0 sm:size-20 sm:border-[3px]", color)}>
                          <Drawing className="size-6.5 stroke-[2.4] sm:size-10" />
                        </span>
                      )}
                      <span className="text-[1.05rem] leading-none font-bold whitespace-nowrap sm:text-xl">{word}</span>
                    </li>
                  ))}
                </ul>
                {/* The glass is darker at the top and the bottom, like a turning drum. */}
                <span className="absolute inset-0 bg-[linear-gradient(rgb(46_44_47/0.3),transparent_22%,transparent_78%,rgb(46_44_47/0.3))]" />
              </div>
              <Button variant="outline" size="icon" disabled={spinning} aria-label={`After this one: ${name}`} onClick={() => step(reel, at[reel]!, 1, 320, "cubic-bezier(0.3,1.5,0.5,1)")} className="shadow-none max-sm:col-start-2 max-sm:row-start-2 max-sm:h-10 max-sm:w-13 hover:translate-0 hover:bg-[#ffc85c] hover:shadow-none disabled:opacity-70">
                <ChevronDown className="size-5 stroke-3" />
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-2xl border-[3px] border-outline bg-[#fffaf0] p-4 sm:mt-5 sm:rounded-3xl sm:p-6">
          <p aria-live="polite" className="grid min-h-[4.2em] content-center text-center text-[1.15rem] leading-snug font-semibold text-balance sm:min-h-[2.8em] sm:text-2xl sm:leading-snug">
            {spinning ? "Let me think…" : request}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 sm:mt-5 sm:gap-4">
            <Button size="lg" variant="outline" disabled={spinning} onClick={spin} className="max-sm:h-12 max-sm:flex-1 max-sm:px-4">
              <Dices /> Spin
            </Button>
            <Button size="lg" disabled={spinning || waiting} onClick={() => onAsk(request)} className="max-sm:h-12 max-sm:flex-1 max-sm:px-4">
              <Sparkles /> Ask Tube
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
