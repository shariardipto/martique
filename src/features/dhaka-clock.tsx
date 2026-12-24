"use client";

import { useSyncExternalStore } from "react";
import { ClockFace } from "@/components/art/contact";
import { cn } from "@/lib/utils";

const tick = (update: () => void) => {
  const timer = setInterval(update, 2000);
  return () => clearInterval(timer);
};
const minute = () => Math.floor(Date.now() / 60_000);

const Hand = ({ turn, className }: { turn: number; className: string }) => (
  <span className={cn("absolute bottom-[48.6%] left-1/2 origin-bottom -translate-x-1/2 rounded-full bg-char", className)} style={{ rotate: `${turn}deg` }} />
);

/** What time it is for the people who answer. Dhaka is six hours ahead of UTC all year. The server does not know the time of the visit, so it leaves it out. */
export function DhakaClock() {
  const now = useSyncExternalStore(tick, minute, () => null);
  const today = now === null ? 610 : (now + 360) % 1440;
  const hour = Math.floor(today / 60);
  const asleep = now !== null && (hour < 7 || hour >= 23);
  return (
    <section className={cn("sticker flex items-center gap-4 rounded-3xl p-4 transition-colors duration-500 sm:gap-6 sm:p-6", asleep ? "bg-[#a19ed8]" : "bg-[#ffdf9d]")}>
      <div aria-hidden className="relative w-24 shrink-0 sm:w-32">
        <ClockFace className="block w-full" />
        <Hand turn={today / 2} className="h-[17%] w-[4.5%]" />
        <Hand turn={(today % 60) * 6} className="h-[26%] w-[3.4%]" />
        <span className="absolute top-[51.4%] left-1/2 size-[8%] -translate-1/2 rounded-full bg-char" />
      </div>
      <div>
        <h2 className="text-xl leading-tight font-bold sm:text-2xl">
          {now === null ? (
            "We're in Dhaka"
          ) : (
            <>
              It&apos;s{" "}
              <time className="whitespace-nowrap tabular-nums">
                {hour % 12 || 12}:{String(today % 60).padStart(2, "0")} {hour < 12 ? "am" : "pm"}
              </time>{" "}
              in Dhaka
            </>
          )}
        </h2>
        <p className="mt-1.5 leading-snug font-medium">{asleep ? "We're asleep. Your letter will be waiting for us in the morning." : "We read every letter ourselves, and answer within one working day."}</p>
      </div>
    </section>
  );
}
