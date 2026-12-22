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
        "flex items-center gap-2 rounded-lg border-2 border-ink bg-surface p-1.5 pl-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand",
        className,
      )}
      onSubmit={(event) => {
        event.preventDefault();
        const text = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        if (onSearch) onSearch(text);
        else router.push(text ? `/explore?q=${encodeURIComponent(text)}` : "/explore");
      }}
    >
      <Search className="size-5 shrink-0" aria-hidden />
      <input
        name="q"
        type="search"
        defaultValue={initial}
        maxLength={80}
        aria-label="Search by product, creator, software or type"
        placeholder="Product, creator, software or type"
        className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-dim"
      />
      <Button type="submit">Search</Button>
    </form>
  );
}
