"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";
import { setHue } from "@/theme/hue";

export interface Answer {
  source: "ai" | "search";
  summary: string;
  picks: { product: Product; reason: string | null }[];
}
interface Ask {
  /** What the visitor wrote. */
  request: string;
  /** What a key below the answer adds to it. */
  extra?: string;
}

export const SHORTEST = 5;
export const LONGEST = 300;
const whole = ({ request, extra }: Ask) => (extra ? `${request.slice(0, LONGEST - extra.length - 1)} ${extra}` : request);

/** The last answer on the finder page. It is still there when the visitor comes back from a product. */
let last: { ask: Ask; answer: Answer } | null = null;

const never = () => () => {};
/** Another page can send words along: /finder?request=… */
const sentAlong = () => new URLSearchParams(location.search).get("request")?.slice(0, LONGEST) ?? "";

/** The talk with Tube: what is typed, what is asked, and the answer. `page`: this is the finder page itself. */
export function useTube(page: boolean) {
  const [typed, setTyped] = useState<string | null>(() => (page && last ? whole(last.ask) : null));
  const words = useSyncExternalStore(never, () => (page ? sentAlong() : ""), () => "");
  const text = typed ?? words;
  const [answer, setAnswer] = useState(() => (page && last ? last : null));
  const [short, setShort] = useState(false);
  const [slow, setSlow] = useState(false);
  const [arrived, setArrived] = useState(0);
  const field = useRef<HTMLTextAreaElement>(null);
  const results = useRef<HTMLDivElement>(null);

  const ask = useMutation({
    mutationFn: (one: Ask) => api<{ data: Answer }>("/ai/recommend", { method: "POST", body: { request: whole(one) }, guest: true }).then(({ data }) => data),
    onSuccess: (data, one) => {
      const now = { ask: one, answer: data };
      setAnswer(now);
      if (!page) return;
      last = now;
      if (data.picks[0]) setHue(data.picks[0].product.hue);
    },
    onError: () => setAnswer(null),
    onSettled: () => setArrived((count) => count + 1),
  });

  // Waits until the answer is on the page, then brings it into view.
  useEffect(() => {
    if (arrived) results.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [arrived]);
  useEffect(() => {
    if (!ask.isPending) return;
    const timer = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(timer);
  }, [ask.isPending]);

  const send = (request: string, extra?: string) => {
    if (ask.isPending) return;
    const one = { request: request.trim(), extra };
    setShort(one.request.length < SHORTEST);
    setSlow(false);
    if (one.request.length < SHORTEST) return field.current?.focus();
    setTyped(whole(one));
    ask.mutate(one);
  };

  /** What Tube is busy with, or was busy with last. */
  const asked = ask.variables ?? answer?.ask;

  return {
    text,
    type: (value: string) => {
      setTyped(value);
      setShort(false);
    },
    send,
    again: () => asked && send(asked.request, asked.extra),
    asked,
    whole,
    answer: answer?.answer,
    error: ask.isError ? ask.error : null,
    waiting: ask.isPending,
    short,
    slow,
    field,
    results,
  };
}

export type Talk = ReturnType<typeof useTube>;
