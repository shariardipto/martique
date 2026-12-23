"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { SearchForm } from "@/components/shared/search-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { huedStyle } from "@/features/products/product-card";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";
import { exploreHref, sorts, type Filters } from "./explore-url";

const fileTypes = ["ZIP", "PDF", "FIG", "PSD", "AI", "SVG", "PNG", "PPTX", "EPUB"];
const ANY = "any";

interface PickProps {
  label: string;
  value: string | undefined;
  options: { value: string; label: string }[];
  any?: string;
  onChange: (value: string | undefined) => void;
}

function Pick({ label, value, options, any, onChange }: PickProps) {
  return (
    <Select value={value ?? ANY} onValueChange={(next) => onChange(next === ANY ? undefined : next)}>
      <SelectTrigger aria-label={label} className="w-full sm:w-auto sm:min-w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {any && <SelectItem value={ANY}>{any}</SelectItem>}
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function SearchBar({ filters }: { filters: Filters }) {
  const router = useRouter();
  return <SearchForm initial={filters.q} className="max-w-2xl" onSearch={(q) => router.push(exploreHref(filters, { q: q || undefined }))} />;
}

export function CategoryTabs({ filters, categories }: { filters: Filters; categories: Category[] }) {
  const tab = "rounded-md px-3.5 py-2 font-medium whitespace-nowrap transition-colors";
  return (
    <nav aria-label="Categories" className="-mx-5 flex gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
      <Link href={exploreHref(filters, { category: undefined })} aria-current={!filters.category ? "page" : undefined} className={cn(tab, "hover:bg-ink/8 aria-[current=page]:bg-ink aria-[current=page]:text-surface")}>
        Everything
      </Link>
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={exploreHref(filters, { category: category.slug })}
          aria-current={filters.category === category.slug ? "page" : undefined}
          style={huedStyle(category.hue)}
          className={cn(tab, "hued flex items-center gap-2 rounded-full border-2 border-outline bg-pop text-char hover:bg-cream aria-[current=page]:bg-cream aria-[current=page]:text-char")}
        >
          <span className="size-3 rounded-[3px] bg-brand ring-1 ring-surface/50" aria-hidden />
          {category.name}
          <span className="text-sm opacity-70">{category.productCount}</span>
        </Link>
      ))}
    </nav>
  );
}

export function FilterBar({ filters }: { filters: Filters }) {
  const router = useRouter();
  const [busy, start] = useTransition();
  const go = (change: Filters) => start(() => router.push(exploreHref(filters, change), { scroll: false }));
  const active = Boolean(filters.min || filters.max || filters.rating || filters.type);

  return (
    <div aria-busy={busy} className={cn("grid grid-cols-2 gap-3 transition-opacity sm:flex sm:flex-wrap sm:items-center", busy && "opacity-60")}>
      <form
        key={`${filters.min}-${filters.max}`}
        className="col-span-2 flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const read = (name: string) => String(data.get(name) ?? "").trim() || undefined;
          go({ min: read("min"), max: read("max") });
        }}
      >
        {(["min", "max"] as const).map((name) => (
          <label key={name} className="relative flex-1 sm:w-32 sm:flex-none">
            <span className="sr-only">{name === "min" ? "Lowest price" : "Highest price"}</span>
            <span className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-dim" aria-hidden>
              <span className="in-bdt">৳</span>
              <span className="in-usd">$</span>
            </span>
            <Input name={name} type="number" inputMode="decimal" min={0} step="any" defaultValue={filters[name]} placeholder={name === "min" ? "Min" : "Max"} className="pl-7" />
          </label>
        ))}
        <Button type="submit" variant="outline">
          Apply
        </Button>
      </form>
      <Pick
        label="Rating"
        value={filters.rating}
        any="Any rating"
        options={[4, 3, 2].map((n) => ({ value: String(n), label: `${n} stars and up` }))}
        onChange={(rating) => go({ rating })}
      />
      <Pick label="File type" value={filters.type?.toUpperCase()} any="Any file type" options={fileTypes.map((type) => ({ value: type, label: type }))} onChange={(type) => go({ type })} />
      {active && (
        <Button variant="ghost" onClick={() => go({ min: undefined, max: undefined, rating: undefined, type: undefined })}>
          <X /> Clear filters
        </Button>
      )}
      <div className="col-span-2 sm:ml-auto">
        <Pick label="Sort by" value={filters.sort ?? "newest"} options={sorts} onChange={(sort) => go({ sort: sort === "newest" ? undefined : sort })} />
      </div>
    </div>
  );
}
