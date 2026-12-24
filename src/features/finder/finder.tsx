"use client";

import { useMutation } from "@tanstack/react-query";
import { Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Art, Pipe } from "@/components/art/kit";
import { ProductArt } from "@/components/art/objects";
import { TubeAtDesk, type Mood } from "@/components/art/people";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ProductCard } from "@/features/products/product-card";
import { api } from "@/lib/api";
import type { ObjectKind } from "@/lib/catalog";
import { messageOf } from "@/lib/forms";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { setHue } from "@/theme/hue";

interface Answer {
  source: "ai" | "search";
  summary: string;
  picks: { product: Product; reason: string | null }[];
}

const SHORTEST = 5;

/** The keys on the desk: a short label to read, a full request to send. */
const examples: { label: string; kind: string; request: string; object: ObjectKind; tile: string }[] = [
  { label: "Café website", kind: "Template", request: "A warm website for my small café", object: "browser", tile: "from-[#ffb07c] to-[#ff6a3f]" },
  { label: "Pitch deck", kind: "Presentation", request: "Slides for a pitch to investors next week", object: "slides", tile: "from-[#ffe1a3] to-[#ffb640]" },
  { label: "Pricing help", kind: "E-book", request: "Help me decide what to charge clients", object: "book", tile: "from-[#fbbdd3] to-[#e25a87]" },
  { label: "Night mode", kind: "UI kit", request: "A dark dashboard my support team can read at night", object: "tiles", tile: "from-[#b3cfee] to-[#6490cb]" },
];

/** A pipe from the side of the desk to the edge of the window. */
const SidePipe = ({ className }: { className: string }) => (
  <Art box="0 0 900 200" className={cn("absolute hidden w-[56rem] lg:block", className)}>
    <Pipe d="M0 150H34a30 30 0 0 0 30-30V70a30 30 0 0 1 30-30H900" />
    <rect x={0} y={129} width={9} height={42} rx={3.5} fill="url(#steel)" />
  </Art>
);

/** Tube at its desk: type a request on the screen or press a key. `children` is the title next to Tube. */
export function Finder({ recolour = false, children }: { recolour?: boolean; children: ReactNode }) {
  const [text, setText] = useState("");
  const [short, setShort] = useState(false);
  const [slow, setSlow] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const ask = useMutation({
    mutationFn: (request: string) =>
      api<{ data: Answer }>("/ai/recommend", { method: "POST", body: { request }, guest: true }).then(({ data }) => data),
    onSuccess: ({ picks }) => {
      if (recolour && picks[0]) setHue(picks[0].product.hue);
    },
  });
  // Waits until the answer is on the page, then brings it into view.
  const answered = ask.data ?? ask.error;
  useEffect(() => {
    if (answered) results.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [answered]);
  useEffect(() => {
    if (!ask.isPending) return;
    const timer = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(timer);
  }, [ask.isPending]);
  const send = (request: string) => {
    if (ask.isPending) return;
    const clean = request.trim();
    setShort(clean.length < SHORTEST);
    setSlow(false);
    if (clean.length < SHORTEST) field.current?.focus();
    else ask.mutate(clean);
  };

  const clean = text.trim();
  const found = ask.data?.picks.length ?? 0;
  const [mood, words]: [Mood, string] = ask.isPending
    ? ["think", slow ? "Still looking. Almost there!" : "Checking the shelves. One moment!"]
    : short
      ? ["hello", "A few more words, please!"]
      : clean && clean !== ask.variables
        ? ["listen", clean.length < 25 ? "I'm listening. Tell me more." : "Got it! Press the button."]
        : ask.isError
          ? ["sorry", "Oh no, that didn't work."]
          : ask.data
            ? found
              ? ["done", `Found ${found === 1 ? "one that fits" : `${found} that fit`}, right below.`]
              : ["sorry", "Nothing here fits that yet."]
            : ["hello", "Hi! Just tell me in your own words."];

  return (
    <div>
      <div className="grid justify-items-center gap-x-12 text-center lg:grid-cols-[29rem_1fr] lg:grid-rows-[1fr_auto] lg:justify-items-start lg:text-left">
        <div className="lg:col-start-2 lg:self-end">{children}</div>
        <p
          role="status"
          className="day relative mt-6 mb-5 rounded-3xl border-[3px] border-outline bg-surface px-4.5 py-2.5 font-semibold sm:px-5 sm:text-lg lg:col-start-2 lg:mb-16"
        >
          <svg viewBox="0 0 30 26" aria-hidden className="absolute top-full left-1/2 -mt-0.5 w-7 fill-surface stroke-outline lg:top-1/2 lg:left-0 lg:mt-0 lg:-translate-x-[88%] lg:-translate-y-1/2 lg:rotate-90">
            <path d="M2 1Q12 10 9 24 22 16 27 1" strokeWidth={3} strokeLinejoin="round" />
          </svg>
          {words}
        </p>
        <TubeAtDesk mood={mood} reading={(text.length % 60) / 60} className="relative z-10 w-[min(24rem,96%)] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:w-full lg:self-end" />
      </div>

      <form
        className="relative rounded-[1.75rem] border-[3px] border-outline bg-[linear-gradient(170deg,#b3afdc,#6a66b8_55%,#4e4aa3)] p-3 sm:rounded-[2.25rem] sm:p-5"
        onSubmit={(event) => {
          event.preventDefault();
          send(text);
        }}
      >
        <SidePipe className="top-1/3 left-full" />
        <SidePipe className="top-1/4 right-full -scale-x-100" />
        <div className="day relative overflow-hidden rounded-2xl border-[3px] border-outline bg-surface p-2 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-cream sm:rounded-3xl sm:p-3">
          {ask.isPending && <span aria-hidden className="absolute inset-y-0 w-[30%] animate-[scan_1.5s_linear_infinite] bg-linear-to-r from-transparent via-pop/45 to-transparent" />}
          <Textarea
            ref={field}
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setShort(false);
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.shiftKey) return;
              event.preventDefault();
              send(text);
            }}
            maxLength={300}
            aria-label="Describe what you're making"
            placeholder="Describe what you're making, who it's for and how it should feel"
            className="relative min-h-22 resize-none border-0 bg-transparent text-lg focus-visible:ring-0 sm:text-xl"
          />
          <div className="relative flex items-center justify-between gap-3 p-1 pl-3.5 max-[22rem]:justify-end">
            <span className="text-sm whitespace-nowrap text-dim tabular-nums max-[22rem]:sr-only">{text ? `${text.length}/300` : "Any language"}</span>
            <Button type="submit" size="lg" disabled={ask.isPending} className="max-sm:h-11 max-sm:px-4.5 max-sm:text-[0.95rem] disabled:opacity-100">
              {ask.isPending ? <Loader2 className="animate-spin" /> : <Sparkles />}
              {ask.isPending ? "Looking" : "Find products"}
            </Button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 px-2 sm:mt-5">
          <p className="font-semibold">Or press a key</p>
          <span aria-hidden className="flex gap-2">
            {["bg-[#ff7d5c]", "bg-[#ffc65c]", "bg-[#cbdc5d]"].map((colour, i) => (
              <i key={colour} style={{ animationDelay: `${i * 0.2}s` }} className={cn("size-3.5 rounded-full border-[2.5px] border-outline", colour, ask.isPending && "animate-[twinkle_0.6s_ease-in-out_infinite]")} />
            ))}
          </span>
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-4 pb-2 sm:gap-x-4 xl:grid-cols-4">
          {examples.map(({ label, kind, request, object, tile }) => (
            <li key={label}>
              {/* A pressed key stays down until Tube has an answer. */}
              <button
                type="button"
                title={request}
                disabled={ask.isPending}
                data-down={(ask.isPending && ask.variables === request) || undefined}
                onClick={() => {
                  setText(request);
                  send(request);
                }}
                className="day group flex size-full gap-1.5 rounded-[1.15rem] border-[3px] border-outline bg-surface p-1.5 text-left shadow-[0_6px_0_var(--outline)] transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[0_10px_0_var(--outline)] active:translate-y-1.5 active:shadow-none data-down:translate-y-1.5 data-down:shadow-none max-sm:flex-col sm:items-center sm:gap-3.5 sm:pr-4"
              >
                <span className={cn("grid h-19 shrink-0 place-items-center rounded-[0.8rem] border-[2.5px] border-outline bg-linear-150 sm:w-24 xl:w-21 2xl:w-24", tile)}>
                  <ProductArt kind={object} className="h-16 transition-transform duration-300 ease-out group-hover:scale-108 group-hover:-rotate-6 xl:h-14.5 2xl:h-16" />
                </span>
                <span className="px-1.5 pb-1 whitespace-nowrap sm:p-0">
                  <span className="block leading-tight font-bold max-[359px]:text-sm sm:text-[1.05rem]">{label}</span>
                  <span className="mt-0.5 block text-sm text-dim">{kind}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </form>

      <div ref={results} className="scroll-mt-24">
        {ask.isError && (
          <div className="mt-8 rounded-xl bg-danger-soft p-5 text-danger">
            <p className="font-semibold">{messageOf(ask.error)}</p>
            <Button variant="outline" size="sm" className="mt-3" onClick={() => ask.variables && ask.mutate(ask.variables)}>
              Try again
            </Button>
          </div>
        )}
        {ask.data &&
          !ask.isPending &&
          (ask.data.picks.length ? (
            <div className="mt-10">
              <p className="mx-auto max-w-2xl text-center text-xl font-semibold text-balance">{ask.data.summary}</p>
              {ask.data.source === "search" && (
                <p className="mt-2 text-center text-dim">The assistant is busy, so these come from a normal search.</p>
              )}
              <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-9">
                {ask.data.picks.map(({ product, reason }) => (
                  <li key={product.id} className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
                    <ProductCard product={product} note={reason && <p className="rounded-md bg-soft px-3 py-2">{reason}</p>} />
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <EmptyState
              className="mt-10"
              title="Nothing on the shelves fits that yet"
              text="Try describing it another way, or look through everything we have."
            >
              <Button asChild variant="outline">
                <Link href="/explore">Explore products</Link>
              </Button>
            </EmptyState>
          ))}
      </div>
    </div>
  );
}
