"use client";

import { queryOptions, useQuery } from "@tanstack/react-query";
import { useEffect, useEffectEvent, useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { api } from "@/lib/api";
import { assetTypes } from "@/lib/catalog";
import type { Page, Product } from "@/lib/types";
import { useGo } from "@/lib/use-go";

export const SHOWN = 4;

/** The words, once somebody stops typing for a moment. */
function useSettled(value: string) {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const wait = setTimeout(() => setSettled(value), 160);
    return () => clearTimeout(wait);
  }, [value]);
  return settled;
}

/** How long a search takes to disappear, in ms. */
export const GONE = 300;

const plain = (name: string) => ` ${name.toLowerCase().replace("-", " ")}`;
const typesFor = (words: string) => (words.length < 2 ? [] : assetTypes.filter(({ name }) => plain(name).includes(plain(words))));

/** Without words: the popular products. */
export const answersTo = (words: string) =>
  queryOptions({
    queryKey: ["quick-search", words],
    staleTime: 5 * 60_000,
    queryFn: ({ signal }) => api<Page<Product>>(`/products?limit=${SHOWN}&${words ? `q=${encodeURIComponent(words)}` : "sort=popular"}`, { signal, guest: true }),
  });

/** What a search field in the menu needs: the text, the answers, and the keys to walk through them. `on`: the answers are being looked at. */
export function useSearchBox({ on, onLeave, onType }: { on: boolean; onLeave: () => void; onType?: (typed: boolean) => void }) {
  const open = useGo();
  const id = useId();
  const [text, setText] = useState("");
  const [picked, setPicked] = useState(-1);
  const words = useSettled(text.trim());
  const { data, isError, isPlaceholderData: old } = useQuery({
    ...answersTo(words),
    enabled: on,
    // Between two words the last answers stay, pale, until the new ones are here. The popular products are no answer to a word.
    placeholderData: (last: Page<Product> | undefined, query) => (words && query?.queryKey[1] ? last : undefined),
  });

  const products = data?.data ?? [];
  const total = data?.meta.total ?? 0;
  const types = typesFor(words);
  const all = !words ? "/explore" : !old && total > products.length ? `/explore?q=${encodeURIComponent(words)}` : undefined;
  // In the order they are seen in: the products, the way to all of them, and the types that fit.
  const hrefs = [...(old ? [] : products.map(({ slug }) => `/products/${slug}`)), ...(all ? [all] : []), ...types.map(({ slug }) => `/explore?category=${slug}`)];
  const at = picked < hrefs.length ? picked : -1;

  const write = (next: string) => {
    setText(next);
    setPicked(-1);
    onType?.(next.trim() !== "");
  };
  // Closed, it is emptied once it is out of sight.
  const empty = useEffectEvent(() => write(""));
  useEffect(() => {
    if (on) return;
    const wait = setTimeout(() => empty(), GONE);
    return () => clearTimeout(wait);
  }, [on]);

  return {
    text,
    clear: () => write(""),
    answers: { id, at, words, types, products, all, total, old, waiting: (!data && !isError) || (old && !products.length), failed: isError && !data, onPoint: setPicked, onPick: onLeave },
    field: {
      name: "q",
      type: "search",
      value: text,
      maxLength: 80,
      autoComplete: "off",
      enterKeyHint: "search" as const,
      role: "combobox",
      "aria-label": "Search by product, software or anything",
      "aria-autocomplete": "list" as const,
      "aria-expanded": on,
      "aria-controls": id,
      "aria-activedescendant": on && at >= 0 ? `${id}-${at}` : undefined,
      onChange: (event: { target: { value: string } }) => write(event.target.value),
      onKeyDown: (event: KeyboardEvent) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (!step || !on || !hrefs.length) return;
        event.preventDefault();
        // One place more than there are answers: there nothing is chosen, and Enter searches for the text.
        setPicked(((at + 1 + step + hrefs.length + 1) % (hrefs.length + 1)) - 1);
      },
    },
    /** The Enter key: to the chosen answer, or to everything that fits the text. */
    submit: (event: FormEvent) => {
      event.preventDefault();
      const typed = text.trim();
      open((on && hrefs[at]) || (typed ? `/explore?q=${encodeURIComponent(typed)}` : "/explore"));
      onLeave();
    },
  };
}

export type Answers = ReturnType<typeof useSearchBox>["answers"];
