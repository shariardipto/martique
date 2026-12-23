"use client";

import { useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { type CSSProperties, type KeyboardEvent as KeyPress, useDeferredValue, useEffect, useState } from "react";
import { FoldSearching } from "@/components/art/people";
import { Price } from "@/components/shared/price";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api";
import type { Role } from "@/lib/auth/server";
import type { Page, Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { menus, type MenuItem } from "./menu";
import { mayLeave } from "./use-unsaved";

const SHOWN = 5;

/** Pages that fit the words. First by their name, then by other words for them, then by their group. */
function findPages(role: Role, words: string) {
  const place = ({ label, also = "" }: MenuItem, title = "") => {
    const at = label.toLowerCase().indexOf(words);
    if (at >= 0) return at;
    if (words.length < 3) return -1;
    if (also.split(" ").some((word) => word.startsWith(words))) return 100;
    return title.toLowerCase().startsWith(words) ? 200 : -1;
  };
  return menus[role]
    .flatMap(({ title, items }) => items.map((item) => ({ ...item, at: place(item, title) })))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at);
}

/** The letters that were typed are thicker. */
function Name({ children: name, words, className = "truncate" }: { children: string; words: string; className?: string }) {
  const at = words ? name.toLowerCase().indexOf(words) : -1;
  return (
    <span className={cn("min-w-0 flex-1", className)}>
      {at < 0 ? (
        name
      ) : (
        <>
          {name.slice(0, at)}
          <b className="font-extrabold">{name.slice(at, at + words.length)}</b>
          {name.slice(at + words.length)}
        </>
      )}
    </span>
  );
}

const Key = ({ children }: { children: string }) => (
  <kbd className="grid h-6 min-w-6 place-items-center rounded-md border-2 border-outline/25 bg-[#fffaf0] px-1.5 font-sans text-xs font-semibold text-char">{children}</kbd>
);

interface FinderProps {
  role: Role;
  counts: Record<string, number>;
  onClose: () => void;
}

function Finder({ role, counts, onClose }: FinderProps) {
  const router = useRouter();
  const here = usePathname();
  const [text, setText] = useState("");
  const words = text.trim().toLowerCase();
  const query = useDeferredValue(words);
  const [picked, setPicked] = useState({ among: "", value: "" });

  const { data, isError } = useQuery<Page<Product>>({
    queryKey: ["command", query],
    enabled: query.length > 1,
    placeholderData: (before) => before,
    queryFn: ({ signal }) => api(`/products?limit=${SHOWN}&q=${encodeURIComponent(query)}`, { signal, guest: true }),
  });
  const pages = findPages(role, words);
  const asks = words.length > 1;
  const products = asks ? (data?.data ?? []) : [];
  const looking = asks && !data && !isError;

  // The first answer is always chosen, so Enter works straight after typing.
  const first = pages[0]?.href ?? products[0]?.id ?? "";
  const among = `${words} ${first}`;
  const value = picked.among === among ? picked.value : first;
  const pick = (next: string) => setPicked({ among, value: next });

  const go = (href: string) => {
    if (href !== here && !mayLeave()) return;
    onClose();
    router.push(href);
  };

  // Without words the pages are in two columns: left and right go from one to the other.
  const rows = Math.ceil(pages.length / 2);
  const sideways = (event: KeyPress) => {
    const step = { ArrowRight: rows, ArrowLeft: -rows }[event.key];
    const next = step && !text && pages[pages.findIndex(({ href }) => href === value) + step];
    if (!next) return;
    event.preventDefault();
    pick(next.href);
  };

  return (
    <Command shouldFilter={false} value={value} onValueChange={pick} onKeyDown={sideways} className="rounded-[1.4rem]">
      <CommandInput value={text} onValueChange={setText} placeholder="Search pages and products" enterKeyHint="go">
        {/* Enter opens the chosen row, except when this button has the focus. */}
        <DialogClose
          onKeyDown={(event) => event.key === "Enter" && event.stopPropagation()}
          className="grid h-8 min-w-8 shrink-0 cursor-pointer place-items-center rounded-full bg-char/8 px-2 text-sm font-medium transition-colors hover:bg-char hover:text-[#fffaf0]"
        >
          <span className="max-sm:sr-only">
            Esc<span className="sr-only">, close</span>
          </span>
          <X className="size-4 sm:hidden" aria-hidden />
        </DialogClose>
      </CommandInput>
      <CommandList className="max-h-[40svh] sm:max-h-[min(27rem,calc(86svh-11rem))]">
        {pages.length > 0 && (
          <CommandGroup
            heading="Pages"
            style={{ "--rows": rows } as CSSProperties}
            className={words ? undefined : "sm:**:[[cmdk-group-items]]:grid sm:**:[[cmdk-group-items]]:auto-cols-fr sm:**:[[cmdk-group-items]]:grid-flow-col sm:**:[[cmdk-group-items]]:grid-rows-[repeat(var(--rows),auto)] sm:**:[[cmdk-group-items]]:gap-x-3"}
          >
            {pages.map(({ href, label, icon: Icon }) => (
              <CommandItem key={href} value={href} onSelect={() => go(href)}>
                <Icon aria-hidden />
                <Name words={words}>{label}</Name>
                {counts[href] ? (
                  <span className="shrink-0 rounded-full border-2 border-char bg-[#ff8a57] px-2 text-xs leading-5 font-bold text-char group-data-[selected=true]/item:bg-[#fffaf0]">
                    {counts[href]}
                    <span className="max-sm:sr-only"> waiting</span>
                  </span>
                ) : null}
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        {products.length > 0 && (
          <CommandGroup heading="Products">
            {products.map(({ id, slug, name, thumbnail, category, seller, price }) => (
              <CommandItem key={id} value={id} onSelect={() => go(`/products/${slug}`)} className="py-1.5">
                <Image src={thumbnail} alt="" width={96} height={72} className="aspect-[4/3] w-14 shrink-0 rounded-md border-[2.5px] border-outline object-cover" />
                <span className="grid min-w-0 flex-1 leading-snug">
                  <Name words={words} className="line-clamp-2">
                    {name}
                  </Name>
                  <span className="truncate text-sm font-normal text-dim group-data-[selected=true]/item:text-char/80">
                    {category.name} by {seller.name}
                  </span>
                </span>
                <Price price={price} className="shrink-0 [&_s]:hidden" />
              </CommandItem>
            ))}
            {data!.meta.total > products.length && (
              <CommandItem value="all" onSelect={() => go(`/explore?q=${encodeURIComponent(words)}`)}>
                <Search aria-hidden />
                <span className="min-w-0 flex-1 truncate">
                  See all {data!.meta.total} products for “{text.trim()}”
                </span>
              </CommandItem>
            )}
          </CommandGroup>
        )}
        {looking && (
          <div role="status" className="grid gap-3 p-3 not-first:mt-3">
            <span className="sr-only">Looking for products</span>
            {[0, 1].map((row) => (
              <Skeleton key={row} className="h-10 rounded-lg" />
            ))}
          </div>
        )}
        {asks && isError && <p className="px-3 py-3 text-dim">Products can’t be searched right now. Please try again in a moment.</p>}
        {!first && !looking && !(asks && isError) && (
          <div role="status" className="px-6 pt-5 pb-7 text-center">
            <p className="text-lg font-bold">{asks ? `Nothing found for “${text.trim()}”` : "Keep typing"}</p>
            <p className="mt-1 text-dim">{asks ? "Try a shorter word, or the name of a page." : "One more letter, and products are searched too."}</p>
          </div>
        )}
      </CommandList>
      <p aria-hidden className="flex items-center gap-5 border-t-2 border-outline/15 px-6 py-3 text-sm text-dim max-sm:hidden">
        <span className="flex items-center gap-1.5">
          <Key>↑</Key>
          <Key>↓</Key>
          {!text && <Key>←</Key>}
          {!text && <Key>→</Key>} Choose
        </span>
        <span className="flex items-center gap-1.5">
          <Key>Enter</Key> Open
        </span>
      </p>
    </Command>
  );
}

interface CommandMenuProps {
  role: Role;
  /** What waits on each page. */
  counts: Record<string, number>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Ctrl+K or ⌘K: jump to a dashboard page or a product. */
export function CommandMenu({ role, counts, open, onOpenChange }: CommandMenuProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      onOpenChange(!open);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="top-24 translate-y-0 gap-0 p-0 text-base sm:top-[14svh] sm:max-w-2xl [@media(max-height:44rem)]:top-6">
        <DialogTitle className="sr-only">Go to</DialogTitle>
        <DialogDescription className="sr-only">Search dashboard pages and products</DialogDescription>
        <FoldSearching className="pointer-events-none absolute right-8 bottom-full -mb-1.5 w-24 sm:right-12 sm:w-32 [@media(max-height:44rem)]:hidden" />
        <Finder role={role} counts={counts} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
