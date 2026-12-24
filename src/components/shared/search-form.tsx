"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchFormProps {
  initial?: string;
  className?: string;
  /** Without this, a search opens the Explore page. */
  onSearch?: (text: string) => void;
}

export function SearchForm({ initial = "", className, onSearch }: SearchFormProps) {
  const router = useRouter();
  return (
    <form
      role="search"
      key={initial}
      className={cn(
        "day sticker flex items-center gap-2 rounded-full bg-surface p-1.5 pl-5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand sm:pl-4",
        className,
      )}
      onSubmit={(event) => {
        event.preventDefault();
        const text = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        if (onSearch) onSearch(text);
        else router.push(text ? `/explore?q=${encodeURIComponent(text)}` : "/explore");
      }}
    >
      <Search className="size-5 shrink-0 max-sm:hidden" aria-hidden />
      <input
        name="q"
        type="search"
        defaultValue={initial}
        maxLength={80}
        aria-label="Search by product, software or anything"
        placeholder="Product, software or anything"
        className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-dim max-sm:placeholder:text-[clamp(0.7rem,calc(6vw-0.45rem),1rem)]"
      />
      <Button type="submit" className="max-sm:size-11 max-sm:p-0">
        <Search className="size-5 sm:hidden" aria-hidden />
        <span className="max-sm:sr-only">Search</span>
      </Button>
    </form>
  );
}
