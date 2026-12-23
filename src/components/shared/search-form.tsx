"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchFormProps {
  initial?: string;
  className?: string;
  /** The small one in the navbar. Enter starts the search. */
  compact?: boolean;
  /** Without this, a search opens the Explore page. */
  onSearch?: (text: string) => void;
}

export function SearchForm({ initial = "", className, compact, onSearch }: SearchFormProps) {
  const router = useRouter();
  return (
    <form
      role="search"
      aria-label={compact ? "Quick search" : undefined}
      key={initial}
      className={cn(
        "day flex items-center gap-2 rounded-full bg-surface focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand",
        compact ? "h-10 px-3.5 text-[0.95rem]" : "sticker p-1.5 pl-4",
        className,
      )}
      onSubmit={(event) => {
        event.preventDefault();
        const text = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        if (onSearch) onSearch(text);
        else router.push(text ? `/explore?q=${encodeURIComponent(text)}` : "/explore");
      }}
    >
      <Search className={cn("shrink-0", compact ? "size-4" : "size-5")} aria-hidden />
      <input
        name="q"
        type="search"
        defaultValue={initial}
        maxLength={80}
        aria-label="Search by product, creator, software or type"
        placeholder={compact ? "Search products" : "Product, creator, software or type"}
        className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-dim"
      />
      {!compact && <Button type="submit">Search</Button>}
    </form>
  );
}
