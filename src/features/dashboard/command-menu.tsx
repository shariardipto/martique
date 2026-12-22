"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useState } from "react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { api } from "@/lib/api";
import type { Role } from "@/lib/auth/server";
import type { Page, Product } from "@/lib/types";
import { menus } from "./menu";

/** Ctrl+K or ⌘K: jump to a dashboard page or a product. */
export function CommandMenu({ role, open, onOpenChange }: { role: Role; open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const query = useDeferredValue(text.trim());

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      onOpenChange(!open);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["command", query],
    enabled: open && query.length > 1,
    placeholderData: (before) => before,
    queryFn: ({ signal }) =>
      api<Page<Product>>(`/products?limit=6&q=${encodeURIComponent(query)}`, { signal, guest: true }).then(({ data }) => data),
  });
  const pages = menus[role]
    .flatMap(({ items }) => items)
    .filter(({ label }) => label.toLowerCase().includes(query.toLowerCase()));
  const go = (href: string) => {
    onOpenChange(false);
    setText("");
    router.push(href);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Go to" description="Search dashboard pages and products">
      <Command shouldFilter={false}>
        <CommandInput value={text} onValueChange={setText} placeholder="Search pages and products" />
        <CommandList>
          <CommandEmpty>Nothing found.</CommandEmpty>
          {pages.length > 0 && (
            <CommandGroup heading="Dashboard">
              {pages.map(({ href, label, icon: Icon }) => (
                <CommandItem key={href} value={href} onSelect={() => go(href)}>
                  <Icon /> {label}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
          {query.length > 1 && products.length > 0 && (
            <CommandGroup heading="Products">
              {products.map(({ id, slug, name, category }) => (
                <CommandItem key={id} value={id} onSelect={() => go(`/products/${slug}`)}>
                  {name} <span className="ml-auto text-sm text-dim">{category.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
