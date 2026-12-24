"use client";

import { LogOut, Search } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import { Fold } from "@/components/art/people";
import { SideStars } from "@/components/art/scenery";
import { Logo } from "@/components/brand/logo";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { SearchList, useSearchBox } from "@/features/search/search-box";
import { useLogout, useUser } from "@/lib/auth/use-user";
import { cn } from "@/lib/utils";
import { huedStyle } from "@/features/products/product-card";
import { roleNames, UserAvatar } from "./user-menu";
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

/** The menu of phones and tablets: the whole screen turns into the shop's store room. The search on top answers in the same place. */
export default function PhoneMenu({ open, view, opener, links, isActive, onClose }: PhoneMenuProps) {
  const { user } = useUser();
  const logout = useLogout();
  const input = useRef<HTMLInputElement>(null);
  // Opened as a menu, the links stay until something is typed.
  const [typed, setTyped] = useState(false);
  const searching = view === "search" || typed;
  const { field, list, submit } = useSearchBox({ on: open && searching, onLeave: onClose, onType: setTyped });
  const shown = useShownType();

  // Turned to landscape on a tablet, the menu of computers takes over.
  useEffect(() => {
    if (!open) return;
    const wide = matchMedia("(min-width: 64rem)");
    wide.addEventListener("change", onClose);
    return () => wide.removeEventListener("change", onClose);
  }, [open, onClose]);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        {/* Nothing to see, but it keeps the page behind from scrolling. */}
        <Dialog.Overlay className="fixed inset-0 z-50" />
        <Dialog.Content
          data-lenis-prevent
          aria-describedby={undefined}
          className="night fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-stage outline-none data-[state=closed]:animate-[menu-out_260ms_ease-in_forwards] data-[state=open]:animate-[menu-in_480ms_cubic-bezier(0.3,0.7,0.2,1)]"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            if (view === "search") input.current?.focus();
            else (event.currentTarget as HTMLElement | null)?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener?.focus({ preventScroll: true });
          }}
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="relative flex min-h-full overflow-x-clip">
            <SideStars />
            <div className={cn(container, "relative flex flex-col pb-6")}>
              <div className="flex h-18 shrink-0 items-center" onClick={(event) => (event.target as HTMLElement).closest("a") && onClose()}>
                <Logo />
                <Dialog.Close asChild>
                  <Button variant="ghost" size="icon" aria-label="Close menu" className="-mr-2 ml-auto">
                    {/* The lines of the menu button turn into a cross. */}
                    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="size-6 [&_path]:origin-center [&_path]:[transform-box:view-box]">
                      <path d="M4 12h16" className="rotate-45 motion-safe:animate-[line-down_420ms_ease-out]" />
                      <path d="M4 12h16" className="-rotate-45 motion-safe:animate-[line-up_420ms_ease-out]" />
                    </svg>
                  </Button>
                </Dialog.Close>
              </div>

              <div>
                <form role="search" onSubmit={submit} className="day mt-1 flex h-13 items-center gap-2.5 rounded-full bg-[#fffaf0] pr-2 pl-5 focus-within:shadow-[0_0_0_3px_var(--pop)]">
                  <Search className="size-5 shrink-0" aria-hidden />
                  <input
                    ref={input}
                    {...field}
                    enterKeyHint="search"
                    placeholder="Product, software or anything"
                    className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-dim max-sm:placeholder:text-[clamp(0.75rem,calc(6vw-0.45rem),1rem)]"
                  />
                </form>
                {searching && (
                  <div className="day sticker mt-4 rounded-[1.3rem] bg-[#fffaf0] p-2 motion-safe:animate-[drop-in_200ms_ease-out]">
                    <SearchList {...list} />
                  </div>
                )}
              </div>

              {!searching && (
                <>
                  <div className="relative mt-5 flex items-end justify-between">
                    <nav aria-label="Main" className="strokes">
                      <ul>
                        {links.map(({ href, label }, i) => (
                          <li key={href} style={{ animationDelay: `${120 + i * 55}ms` }} className="motion-safe:animate-[line-up-in_420ms_cubic-bezier(0.2,0.9,0.3,1.2)_both]">
                            <Link href={href} onClick={onClose} aria-current={isActive(href) ? "page" : undefined} className="relative inline-block py-1.5 font-groovy text-[clamp(1.6rem,7.5vw,2.4rem)] leading-[1.15] whitespace-nowrap">
                              {label}
                              <Stroke className="-bottom-0.5 h-2.5" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                    <Fold className="pointer-events-none -mb-1 w-[clamp(4.8rem,24vw,8.5rem)] shrink-0 max-[21rem]:hidden" />
                  </div>

                  <nav aria-label="Product types" className="mt-2">
                    <ul className="shelves -mx-3 grid grid-cols-4 md:grid-cols-8">
                      {typeLinks.map(({ slug, name, hue, art }) => (
                        <li key={name}>
                          <Link
                            href={typeHref(slug)}
                            onClick={onClose}
                            aria-current={shown === slug ? "true" : undefined}
                            style={huedStyle(hue)}
                            className="group/type day relative flex h-full flex-col items-center justify-end px-0.5 pt-3.5 outline-none"
                          >
                            <span className="block aspect-[22/19] w-[72%] max-w-[5.6rem] origin-bottom transition-transform duration-300 group-active/type:scale-110">{art}</span>
                            <span className="mt-2.5 mb-1.75 flex h-10 w-full items-center justify-center rounded-md border-2 border-char bg-[#fffaf0] text-center text-[clamp(0.65rem,3.06vw,0.9rem)] leading-[1.1] font-semibold tracking-tight max-[22.4rem]:tracking-[-0.05em] md:max-lg:text-[0.73rem] text-balance text-char group-focus-visible/type:outline-3 group-focus-visible/type:outline-[#ffc85c] group-aria-[current=true]/type:bg-[#ffc85c]">
                              {name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <ul className="mt-5 flex flex-wrap gap-x-[clamp(0.75rem,4vw,1.6rem)] gap-y-1 text-[clamp(0.9rem,3.8vw,1rem)]">
                    {more.map(({ href, label }) => (
                      <li key={href}>
                        <Link href={href} onClick={onClose} className="inline-block py-1.5 font-medium underline-offset-4 hover:underline">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    {user ? (
                      <div className="day sticker flex items-center gap-3 rounded-[1.2rem] bg-[#fffaf0] p-2.5">
                        <Link href={`/dashboard/${user.role}/profile`} onClick={onClose} aria-label="Your profile" className="flex min-w-0 flex-1 items-center gap-3 rounded-[0.8rem]">
                          <UserAvatar name={user.name} image={user.image} />
                          <span className="min-w-0">
                            <span className="block truncate leading-tight font-bold">{user.name}</span>
                            <span className="block text-sm text-dim">{roleNames[user.role]}</span>
                          </span>
                        </Link>
                        <Button variant="outline" size="sm" onClick={() => (onClose(), logout())}>
                          <LogOut aria-hidden /> Log out
                        </Button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3.5 pl-1">
                        <Button asChild size="lg" variant="outline" className="px-3" onClick={onClose}>
                          <Link href="/login">Login</Link>
                        </Button>
                        <Button asChild size="lg" className="px-3" onClick={onClose}>
                          <Link href="/register">Register</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
