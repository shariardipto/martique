"use client";

import { ChevronDown, Search } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Fold } from "@/components/art/people";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import { SearchList, useSearchBox } from "@/features/search/search-box";
import { useUser } from "@/lib/auth/use-user";
import { cn } from "@/lib/utils";
import { MenuAccount, MenuPanel } from "./menu-panel";
import { typeHref, typeLinks, useShownType } from "./products-panel";
import { Stroke, type NavItem } from "./stroke";

export type PhoneView = "menu" | "search";

interface PhoneMenuProps {
  open: boolean;
  /** What it was opened for. */
  view: PhoneView;
  /** The button that opened it. The focus goes back there. */
  opener: HTMLElement;
  links: NavItem[];
  isActive: (href: string) => boolean;
  onClose: () => void;
}

const more = [
  { href: "/finder", label: "Product finder" },
  { href: "/compare", label: "Compare" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** All product types under "Products", two in a row. */
function Types({ id, open, onPick }: { id: string; open: boolean; onPick: () => void }) {
  const shown = useShownType();
  return (
    <div id={id} inert={!open} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
      <ul className="grid min-h-0 grid-cols-2 gap-x-2 overflow-hidden">
        {typeLinks.map(({ slug, name, hue, art }, i) => (
          <li key={name} className={cn(i > 5 && "pb-3")}>
            <Link
              href={typeHref(slug)}
              onClick={onPick}
              aria-current={shown === slug ? "true" : undefined}
              style={huedStyle(hue)}
              className="-ml-1.5 flex min-h-12 items-center gap-2.5 rounded-[0.8rem] p-1.5 max-[22.4rem]:gap-2 text-[clamp(0.8rem,3.9vw,0.98rem)] leading-tight font-medium aria-[current=true]:bg-[#ffc85c] aria-[current=true]:text-char"
            >
              <span className="grid h-9 w-12 shrink-0 place-items-center rounded-[0.5rem] max-[22.4rem]:w-10 border-2 border-outline bg-[oklch(0.88_0.085_var(--h))]">
                <span className="block h-7 w-9 max-[22.4rem]:w-8">{art}</span>
              </span>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The menu of phones and tablets. The search on top answers in the same place. */
export default function PhoneMenu({ open, view, opener, links, isActive, onClose }: PhoneMenuProps) {
  const { user } = useUser();
  const input = useRef<HTMLInputElement>(null);
  // Opened as a menu, the links stay until something is typed.
  const [typed, setTyped] = useState(false);
  const searching = view === "search" || typed;
  const { field, list, submit } = useSearchBox({ on: open && searching, onLeave: onClose, onType: setTyped });
  const shown = useShownType();
  // On the page of one type, the types are open already.
  const [types, setTypes] = useState<boolean>();
  const typesOpen = types ?? Boolean(shown);

  return (
    <MenuPanel
      open={open}
      onClose={onClose}
      title="Menu"
      first={view === "search" ? input : undefined}
      opener={opener}
      foot={
        searching ? null : user ? (
          <MenuAccount person={user} onPick={onClose} />
        ) : (
          <div className="grid grid-cols-2 gap-3.5 pl-1">
            <Button asChild variant="outline" className="h-12" onClick={onClose}>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild className="h-12" onClick={onClose}>
              <Link href="/register">Register</Link>
            </Button>
          </div>
        )
      }
    >
      <form role="search" onSubmit={submit} className="day flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-[#fffaf0] pr-2 pl-4.5 focus-within:shadow-[0_0_0_3px_var(--pop)]">
        <Search className="size-5 shrink-0" aria-hidden />
        <input
          ref={input}
          {...field}
          enterKeyHint="search"
          placeholder="Product, software or anything"
          className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-dim max-sm:placeholder:text-[clamp(0.75rem,calc(6vw-0.45rem),1rem)]"
        />
      </form>

      {searching ? (
        <div className="day sticker mt-4 rounded-[1.3rem] bg-[#fffaf0] p-2 motion-safe:animate-[drop-in_200ms_ease-out]">
          <SearchList {...list} />
        </div>
      ) : (
        <>
          <nav aria-label="Main" className="strokes mt-3">
            <ul>
              {links.map(({ href, label }) => {
                const products = href === "/explore";
                return (
                  <li key={href} className="border-b-2 border-ink/12">
                    <div className="flex items-center">
                      <Link href={href} onClick={onClose} aria-current={isActive(href) ? "page" : undefined} className="flex h-[clamp(3.25rem,7.4svh,3.9rem)] flex-1 items-center font-groovy text-[clamp(1.45rem,6.7vw,1.7rem)] leading-none whitespace-nowrap">
                        <span className="relative">
                          {label}
                          <Stroke className="-bottom-2 h-2" />
                        </span>
                      </Link>
                      {products && (
                        <button
                          type="button"
                          aria-label="Product types"
                          aria-expanded={typesOpen}
                          aria-controls="phone-types"
                          onClick={() => setTypes(!typesOpen)}
                          className="-mr-1 grid size-11 place-items-center rounded-full"
                        >
                          <span className={cn("grid size-9 place-items-center rounded-full transition-colors", typesOpen ? "bg-ink text-stage" : "bg-ink/12")}>
                            <ChevronDown className={cn("size-5 transition-transform duration-300", typesOpen && "-rotate-180")} strokeWidth={2.4} aria-hidden />
                          </span>
                        </button>
                      )}
                    </div>
                    {products && <Types id="phone-types" open={typesOpen} onPick={onClose} />}
                  </li>
                );
              })}
            </ul>
          </nav>

          <ul className="mt-4 grid grid-cols-2 gap-x-2">
            {more.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={onClose} aria-current={isActive(href) ? "page" : undefined} className="flex h-11 items-center font-medium text-dim aria-[current=page]:text-ink">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Stands on the line at the bottom, where there is room. */}
          {!typesOpen && <Fold className="pointer-events-none mt-auto -mb-6 w-24 shrink-0 self-end max-[21rem]:hidden [@media(max-height:42rem)]:hidden" />}
        </>
      )}
    </MenuPanel>
  );
}
