"use client";

import { ArrowDownUp, ArrowRight, SlidersHorizontal, Star, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, use, useEffect, useOptimistic, useRef, useState, useTransition, type ReactNode } from "react";
import { Crate, FoldHands, FoldPeek, Valance } from "@/components/art/counter";
import { ProductArt } from "@/components/art/objects";
import { SearchForm } from "@/components/shared/search-form";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { huedStyle } from "@/features/products/product-card";
import { plural } from "@/lib/format";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";
import { exploreHref, sorts, type Filters } from "./explore-url";

const fileTypes = ["ZIP", "PDF", "FIG", "PSD", "AI", "SVG", "PNG", "PPTX", "EPUB"];
const ANY = "any";

const pill = "flex h-12 items-center rounded-full border-[2.5px] border-outline bg-surface";

const Browse = createContext<{ filters: Filters; busy: boolean; go: (change: Filters) => void } | null>(null);
const useBrowse = () => use(Browse)!;

/** Holds the filters. A choice shows at once, and the page stays where it is while the new products are on their way. */
export function BrowseProvider({ filters, children }: { filters: Filters; children: ReactNode }) {
  const router = useRouter();
  const [busy, start] = useTransition();
  const [now, setNow] = useOptimistic(filters);
  const go = (change: Filters) =>
    start(() => {
      setNow({ ...now, page: undefined, ...change });
      router.push(exploreHref(now, change), { scroll: false });
    });
  return <Browse value={{ filters: now, busy, go }}>{children}</Browse>;
}

/* ---------- The counter ---------- */

/** The search field, with Fold looking over it. */
export function SearchBar() {
  const { filters, go } = useBrowse();
  return (
    <div data-turn="" className="group/search relative">
      <FoldPeek className="absolute right-10 bottom-[calc(100%-3px)] w-28 transition-transform duration-500 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-focus-within/search:-translate-y-2 lg:w-34" />
      <SearchForm initial={filters.q} className="relative" onSearch={(q) => go({ q: q || undefined })} />
      <FoldHands className="absolute right-10 bottom-[calc(100%-3px)] w-28 lg:w-34" />
    </div>
  );
}

/** Every product type stands on the counter. The chosen one is in the light. */
export function TypeCounter({ categories }: { categories: Category[] }) {
  const { filters, go } = useBrowse();
  const row = useRef<HTMLUListElement>(null);
  const chosen = filters.category;

  // On phones the row scrolls sideways: keep the chosen one in the middle.
  useEffect(() => {
    const list = row.current!;
    const item = list.querySelector<HTMLElement>("[aria-current]")?.parentElement;
    if (item && list.scrollWidth > list.clientWidth) list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, [chosen]);

  const items = [{ slug: undefined, name: "Everything", hue: undefined, art: <Crate className="size-full" /> }, ...categories.map(({ slug, name, hue, object }) => ({ slug, name, hue, art: <ProductArt kind={object} className="size-full" /> }))];
  return (
    <nav aria-label="Product types" data-turn="" className="relative">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-22 border-y-[3px] border-outline bg-[#e9b878]">
        <div className="h-4 border-b-[3px] border-outline/80 bg-[#f6d6a5]" />
      </div>
      <ul ref={row} className={cn(container, "relative flex overflow-x-auto pt-9 [scrollbar-width:none] lg:grid lg:auto-cols-fr lg:grid-flow-col lg:overflow-visible")}>
        {items.map(({ slug, name, hue, art }) => (
          <li key={name} className="shrink-0">
            <Link
              href={exploreHref(filters, { category: slug })}
              scroll={false}
              onNavigate={(event) => {
                event.preventDefault();
                go({ category: slug });
              }}
              aria-current={chosen === slug ? "page" : undefined}
              style={hue === undefined ? undefined : huedStyle(hue)}
              className="group/type relative flex w-29 flex-col items-center outline-none lg:w-auto"
            >
              <span aria-hidden className="absolute top-1 left-1/2 size-28 -translate-x-1/2 scale-60 rounded-full bg-[#ffc85c]/20 [clip-path:inset(-1.5rem_-1.5rem_41%_-1.5rem)] opacity-0 shadow-[0_0_0_18px_rgb(255_200_92/0.12)] transition-[scale,opacity] duration-500 group-aria-[current=page]/type:scale-100 group-aria-[current=page]/type:opacity-100 lg:size-32" />
              <span className="relative block h-22 w-[6.4rem] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover/type:-translate-y-2 group-hover/type:-rotate-3 group-aria-[current=page]/type:scale-115 lg:h-25 lg:w-29">{art}</span>
              <span className="relative mt-3.5 mb-2.5 flex h-11 items-center justify-center rounded-lg border-[2.5px] border-char bg-[#fffaf0] px-2.5 text-center text-[0.9rem] leading-[1.1] lg:max-xl:px-2 lg:max-xl:text-[0.83rem] font-semibold text-balance text-char transition-colors group-hover/type:bg-[#ffe9bd] group-focus-visible/type:outline-3 group-focus-visible/type:outline-offset-2 group-focus-visible/type:outline-char group-aria-[current=page]/type:bg-[oklch(0.8_0.145_var(--h))]">
                {name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { Valance };

/* ---------- Filters ---------- */

const Currency = () => (
  <span aria-hidden className="text-dim">
    <span className="in-bdt">৳</span>
    <span className="in-usd">$</span>
  </span>
);

function PriceFilter({ className }: { className?: string }) {
  const { filters, go } = useBrowse();
  return (
    <form
      key={`${filters.min}-${filters.max}`}
      aria-label="Price"
      className={cn(pill, "gap-1.5 pr-1 pl-4 focus-within:ring-3 focus-within:ring-brand/40", className)}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const [min, max] = ["min", "max"].map((name) => String(data.get(name) ?? "").trim() || undefined);
        // The wrong way round is still clear enough.
        go(min && max && Number(min) > Number(max) ? { min: max, max: min } : { min, max });
      }}
    >
      {(["min", "max"] as const).map((name) => (
        <label key={name} className={cn("flex min-w-0 flex-1 items-center gap-1 lg:flex-none", name === "min" ? "lg:w-15.5 xl:w-19" : "lg:w-20 xl:w-23")}>
          {name === "max" && (
            <span aria-hidden className="mr-1 text-dim">
              –
            </span>
          )}
          <span className="sr-only">{name === "min" ? "Lowest price" : "Highest price"}</span>
          <Currency />
          <input
            name={name}
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            defaultValue={filters[name]}
            placeholder={name === "min" ? "Min" : "Max"}
            className="w-full min-w-0 [appearance:textfield] bg-transparent py-1 outline-none placeholder:text-dim [&::-webkit-inner-spin-button]:appearance-none"
          />
        </label>
      ))}
      <button type="submit" aria-label="Apply price" title="Apply price" className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-outline bg-pop text-char transition-transform hover:translate-x-0.5">
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}

/** Point at a star to see the choice, press it to choose, press it again to let go. */
function StarFilter({ className }: { className?: string }) {
  const { filters, go } = useBrowse();
  const [over, setOver] = useState(0);
  const chosen = Number(filters.rating) || 0;
  const shown = over || chosen;
  return (
    <div role="group" aria-label="Rating" className={cn(pill, "px-3", className)} onPointerLeave={() => setOver(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={n === chosen}
          aria-label={n === 5 ? "5 stars" : `${plural(n, "star")} and up`}
          className="rounded-md px-0.5 py-2 transition-transform hover:-translate-y-0.5 hover:-rotate-8"
          onPointerEnter={(event) => event.pointerType === "mouse" && setOver(n)}
          onClick={() => {
            setOver(0);
            go({ rating: n === chosen ? undefined : String(n) });
          }}
        >
          <Star className={cn("size-6 text-char transition-colors", n <= shown ? "fill-[#ffc85c]" : "fill-char/10")} strokeWidth={1.8} />
        </button>
      ))}
      <span aria-hidden className="ml-1.5 w-10 text-sm font-medium text-dim lg:max-xl:hidden">
        {!shown ? "Any" : shown < 5 ? "& up" : "only"}
      </span>
    </div>
  );
}

interface PickProps {
  label: string;
  value: string | undefined;
  options: { value: string; label: string }[];
  any?: string;
  icon?: ReactNode;
  className?: string;
  onChange: (value: string | undefined) => void;
}

function Pick({ label, value, options, any, icon, className, onChange }: PickProps) {
  return (
    <Select value={value ?? ANY} onValueChange={(next) => onChange(next === ANY ? undefined : next)}>
      <SelectTrigger aria-label={label} className={cn("gap-2 rounded-full border-[2.5px] pr-4 pl-4.5 font-medium *:data-[slot=select-value]:mr-auto data-[size=default]:h-12 max-[22rem]:pr-3 max-[22rem]:pl-4 max-[22rem]:text-sm", className)}>
        {icon}
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="end" className="rounded-xl border-[2.5px] border-outline p-1 shadow-[-4px_4px_0_var(--outline)] ring-0">
        {[...(any ? [{ value: ANY, label: any }] : []), ...options].map((option) => (
          <SelectItem key={option.value} value={option.value} className="py-2 pl-3 text-base">
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const nothing = { min: undefined, max: undefined, rating: undefined, type: undefined };

/** Number of products on the left, everything that changes it on the right. Phones get the filters in a drawer. */
export function Toolbar({ total }: { total: number }) {
  const { filters, go } = useBrowse();
  const type = filters.type?.toUpperCase();
  const active = [filters.min || filters.max, filters.rating, type].filter(Boolean).length;

  const chips: { name: string; label: ReactNode; off: Filters }[] = [];
  if (filters.q) chips.push({ name: "search", label: `“${filters.q}”`, off: { q: undefined } });
  if (filters.min || filters.max)
    chips.push({
      name: "price",
      label: (
        <>
          {filters.min ? "" : "Up to "}
          <Currency />
          {filters.min ?? filters.max}
          {filters.min && (filters.max ? ` – ${filters.max}` : " and up")}
        </>
      ),
      off: { min: undefined, max: undefined },
    });
  if (filters.rating) chips.push({ name: "rating", label: filters.rating === "5" ? "5 stars" : `${plural(Number(filters.rating), "star")} and up`, off: { rating: undefined } });
  if (type) chips.push({ name: "file type", label: type, off: { type: undefined } });

  return (
    <div id="products" className="scroll-mt-24">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:max-xl:gap-2">
        <h2 aria-live="polite" className="mr-auto font-groovy text-[1.7rem] tracking-normal max-lg:w-full sm:text-3xl lg:max-xl:text-2xl">
          {plural(total, "product")}
        </h2>
        <PriceFilter className="hidden lg:flex" />
        <StarFilter className="hidden lg:flex" />
        <Pick label="File type" value={type} any="Any file type" options={fileTypes.map((value) => ({ value, label: value }))} className="hidden lg:flex" onChange={(next) => go({ type: next })} />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="h-12 grow text-base max-[22rem]:px-3 max-[22rem]:text-sm lg:hidden">
              <SlidersHorizontal aria-hidden className="max-[22rem]:hidden" /> Filters
              {active > 0 && <span className="grid size-6 place-items-center rounded-full border-2 border-outline bg-pop text-sm">{active}</span>}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="day gap-0 rounded-t-[1.8rem] bg-paper px-5 pt-6 pb-7 text-base data-[side=bottom]:border-t-[3px] data-[side=bottom]:border-outline">
            <SheetTitle className="font-groovy text-2xl">Filters</SheetTitle>
            <SheetDescription className="sr-only">Every choice changes the products right away.</SheetDescription>
            <p className="mt-5 mb-2 font-semibold">Price</p>
            <PriceFilter />
            <p className="mt-5 mb-2 font-semibold">Rating</p>
            <StarFilter className="w-fit" />
            <p className="mt-5 mb-2 font-semibold">File type</p>
            <div className="flex flex-wrap gap-2">
              {fileTypes.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={value === type}
                  onClick={() => go({ type: value === type ? undefined : value })}
                  className="h-10 rounded-full border-[2.5px] border-outline bg-surface px-4 text-sm font-semibold aria-pressed:bg-pop"
                >
                  {value}
                </button>
              ))}
            </div>
            <div className="mt-7 flex gap-3">
              {active > 0 && (
                <Button variant="outline" size="lg" onClick={() => go(nothing)}>
                  Clear
                </Button>
              )}
              <SheetClose asChild>
                <Button size="lg" className="flex-1">
                  Show {plural(total, "product")}
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
        <Pick
          label="Sort by"
          value={filters.sort ?? "newest"}
          options={sorts}
          icon={<ArrowDownUp aria-hidden className="size-4 max-[22rem]:hidden" />}
          className="max-lg:grow max-[22rem]:px-3 max-[22rem]:text-sm"
          onChange={(sort) => go({ sort: sort === "newest" ? undefined : sort })}
        />
      </div>
      {chips.length > 0 && (
        <ul className="mt-4 flex flex-wrap items-center gap-2">
          {chips.map(({ name, label, off }) => (
            <li key={name}>
              <button type="button" onClick={() => go(off)} className="group/chip flex h-9 items-center gap-1.5 rounded-full border-2 border-outline bg-pop pr-2.5 pl-3.5 text-sm font-semibold text-char">
                <span className="sr-only">Remove {name}: </span>
                <span className="max-w-60 truncate">{label}</span>
                <X aria-hidden className="size-4 transition-transform group-hover/chip:rotate-90" />
              </button>
            </li>
          ))}
          {chips.length > 1 && (
            <li>
              <button type="button" onClick={() => go({ ...nothing, q: undefined })} className="h-9 px-2 text-sm font-semibold underline underline-offset-4">
                Clear all
              </button>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

/** The products step back while new ones are on their way. */
export function Results({ children }: { children: ReactNode }) {
  const { busy } = useBrowse();
  return (
    <div aria-busy={busy} className={cn("transition-opacity duration-200", busy && "opacity-45")}>
      {children}
    </div>
  );
}
