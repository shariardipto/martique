"use client";

import { useMutation } from "@tanstack/react-query";
import { Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { LogoMark } from "@/components/brand/logo";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ProductCard } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";
import type { Product } from "@/lib/types";
import { setHue } from "@/theme/hue";

interface Answer {
  source: "ai" | "search";
  summary: string;
  picks: { product: Product; reason: string | null }[];
}

const examples = [
  "A warm website for my small restaurant",
  "Slides for a pitch to investors next week",
  "Help me decide what to charge clients",
  "A dark dashboard my support team can read at night",
];

export function Finder({ recolour = false }: { recolour?: boolean }) {
  const [text, setText] = useState("");
  const results = useRef<HTMLDivElement>(null);
  const ask = useMutation({
    mutationFn: (request: string) =>
      api<{ data: Answer }>("/ai/recommend", { method: "POST", body: { request }, guest: true }).then(({ data }) => data),
    onSuccess: ({ picks }) => {
      if (recolour && picks[0]) setHue(picks[0].product.hue);
      requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    },
  });
  const send = (request: string) => {
    const clean = request.trim();
    if (clean.length >= 5 && !ask.isPending) ask.mutate(clean);
  };

  return (
    <div>
      <form
        className="rounded-xl border-2 border-ink bg-surface p-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand"
        onSubmit={(event) => {
          event.preventDefault();
          send(text);
        }}
      >
        <Textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey) return;
            event.preventDefault();
            send(text);
          }}
          maxLength={300}
          aria-label="Describe what you're making"
          placeholder="Describe what you're making, who it's for and how it should feel"
          className="min-h-20 resize-none border-0 bg-transparent text-lg focus-visible:ring-0"
        />
        <div className="flex items-center justify-between gap-3 pt-2 pl-3">
          <span className="text-sm text-dim tabular-nums">{text.length}/300</span>
          <Button type="submit" disabled={ask.isPending || text.trim().length < 5}>
            {ask.isPending ? <Loader2 className="animate-spin" /> : <Sparkles />}
            {ask.isPending ? "Looking" : "Find products"}
          </Button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            disabled={ask.isPending}
            onClick={() => {
              setText(example);
              send(example);
            }}
            className="rounded-md border border-ink/25 px-3 py-1.5 text-left text-[0.95rem] transition-colors hover:border-ink hover:bg-ink hover:text-surface disabled:opacity-55"
          >
            {example}
          </button>
        ))}
      </div>

      <div ref={results} aria-live="polite" className="scroll-mt-24">
        {ask.isPending && (
          <div className="mt-10 flex items-center gap-5 [perspective:600px]">
            <LogoMark className="h-12 animate-[fold_1.6s_ease-in-out_infinite]" />
            <p className="text-lg">Reading your request and checking the shelves. This can take a few seconds.</p>
          </div>
        )}
        {ask.isError && (
          <div className="mt-10 rounded-xl bg-danger-soft p-5 text-danger">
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
              <p className="max-w-2xl text-xl font-semibold text-pretty">{ask.data.summary}</p>
              {ask.data.source === "search" && (
                <p className="mt-2 text-dim">The assistant is busy, so these come from a normal search.</p>
              )}
              <ul className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {ask.data.picks.map(({ product, reason }) => (
                  <li key={product.id}>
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
