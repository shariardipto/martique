"use client";

import { ArrowLeft, LogOut, Menu } from "lucide-react";
import { animate } from "motion/mini";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { MenuAccount, MenuPanel } from "@/components/layout/menu-panel";
import { roleNames, UserAvatar } from "@/components/layout/user-avatar";
import UserMenu from "@/components/layout/user-menu";
import { Lens } from "@/components/shared/lens";
import { Button } from "@/components/ui/button";
import type { Role } from "@/lib/auth/server";
import { useLogout, useUser } from "@/lib/auth/use-user";
import { cn } from "@/lib/utils";
import { BRAND_HUE, setHue } from "@/theme/hue";
import { CommandMenu } from "./command-menu";
import { activeItem, menus, waitingFor } from "./menu";
import { useStats } from "./use-stats";

interface Person {
  name: string;
  email: string;
  image?: string | null;
  role: Role;
}

/** How many wait on that page. */
const Count = ({ count, className }: { count?: number; className?: string }) =>
  count ? (
    <span className={cn("grid h-6 min-w-6 place-items-center rounded-full border-2 border-char bg-[#ff8a57] px-1.5 text-xs font-bold text-char", className)}>
      {count > 99 ? "99+" : count}
      <span className="sr-only"> waiting</span>
    </span>
  ) : null;

interface SideMenuProps {
  role: Role;
  counts: Record<string, number>;
  /** The menu is on the page twice: beside it, and in the panel on phones. */
  place: "side" | "panel";
  onPick?: () => void;
}

/** Where the mark was a moment ago, seen from the top of the menu. */
const last: Partial<Record<SideMenuProps["place"], number>> = {};

/** A soft spring: a little too far, and back. */
const spring = (time: number) => {
  const t = time * 0.55;
  return time === 1 ? 1 : 1 - Math.exp(-16 * t) * (Math.cos(12.8 * t) + 1.25 * Math.sin(12.8 * t));
};

/** The mark of the page you are on. It glides there from the page before, behind the words. */
function Here({ place }: Pick<SideMenuProps, "place">) {
  const mark = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const here = mark.current!;
    const menu = here.closest("nav")!;
    const row = here.parentElement!;
    const way = (last[place] ?? row.offsetTop) - row.offsetTop;
    const glide = way && !matchMedia("(prefers-reduced-motion: reduce)").matches ? animate(here, { transform: [`translateY(${way}px)`, "translateY(0px)"] }, { duration: 0.55, ease: spring }) : null;
    return () => {
      // The next one starts right where this one is, also when it is still on its way.
      last[place] = here.getBoundingClientRect().top - menu.getBoundingClientRect().top;
      queueMicrotask(() => delete last[place]);
      glide?.cancel();
    };
  }, [place]);
  return <span ref={mark} aria-hidden className="absolute inset-0 -z-1 rounded-lg border-[2.5px] border-outline bg-pop shadow-[-4px_4px_0_var(--outline)]" />;
}

function SideMenu({ role, counts, place, onPick }: SideMenuProps) {
  const current = activeItem(role, usePathname());
  return (
    <nav aria-label="Dashboard" className="relative isolate grid gap-5">
      {menus[role].map(({ title, items }, index) => (
        <div key={title ?? index}>
          {title && <h2 className="mb-1 px-3 text-sm font-semibold tracking-normal text-dim">{title}</h2>}
          <ul className="grid gap-0.5">
            {items.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onPick}
                  aria-current={current?.href === href ? "page" : undefined}
                  className="group relative flex h-11 items-center gap-2.5 rounded-lg px-3 font-medium transition-colors hover:bg-ink/8 aria-[current=page]:bg-transparent aria-[current=page]:delay-90 aria-[current=page]:font-semibold aria-[current=page]:text-char"
                >
                  {current?.href === href && <Here place={place} />}
                  <Icon className="relative size-5 shrink-0 transition-transform duration-200 group-hover:scale-115 group-hover:-rotate-8" aria-hidden />
                  <span className="relative min-w-0 flex-1 truncate">{label}</span>
                  <Count count={counts[href]} className="relative" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function PersonCard({ person }: { person: Person }) {
  const logout = useLogout();
  return (
    <div className="flex items-center gap-3 rounded-xl border-[2.5px] border-outline bg-surface p-3">
      <UserAvatar name={person.name} image={person.image} className="border-[2.5px] border-outline [&_[data-slot=avatar-fallback]]:text-char" />
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 leading-tight font-semibold break-words">{person.name}</p>
        <p className="text-sm text-dim">{roleNames[person.role]}</p>
      </div>
      <Button variant="ghost" size="icon-sm" aria-label="Log out" title="Log out" onClick={logout}>
        <LogOut />
      </Button>
    </div>
  );
}

/** On phones the pages used most are always under the thumb. */
function TabBar({ role, counts, onMenu }: { role: Role; counts: Record<string, number>; onMenu: (opener: HTMLElement) => void }) {
  const current = activeItem(role, usePathname());
  const tabs = menus[role].flatMap(({ items }) => items).filter(({ tab }) => tab);
  const elsewhere = Object.entries(counts).some(([href, count]) => count > 0 && !tabs.some((tab) => tab.href === href));
  const place = "group relative flex flex-1 flex-col items-center gap-0.5 pt-2 pb-1.5 text-xs font-medium";
  const bubble = "relative grid h-8 w-13 place-items-center rounded-full border-[2.5px] border-transparent transition-colors group-aria-[current=page]:border-outline group-aria-[current=page]:bg-pop group-aria-[current=page]:text-char";
  return (
    <nav aria-label="Main dashboard pages" className="night fixed inset-x-0 bottom-0 z-40 flex border-t-[3px] border-outline bg-stage px-1 pb-[env(safe-area-inset-bottom)] lg:hidden print:hidden">
      {tabs.map(({ href, tab, icon: Icon }) => (
        <Link key={href} href={href} aria-current={current?.href === href ? "page" : undefined} className={place}>
          <span className={bubble}>
            <Icon className="size-5" aria-hidden />
            <Count count={counts[href]} className="absolute -top-1.5 -right-1 h-5 min-w-5 px-1" />
          </span>
          {tab}
        </Link>
      ))}
      <button type="button" aria-label="Open dashboard menu" onClick={(event) => onMenu(event.currentTarget)} aria-current={current && !current.tab ? "page" : undefined} className={place}>
        <span className={bubble}>
          <Menu className="size-5" aria-hidden />
          {elsewhere && <span aria-hidden className="absolute -top-0.5 right-1 size-3 rounded-full border-2 border-char bg-[#ff8a57]" />}
        </span>
        Menu
      </button>
    </nav>
  );
}

export function DashboardShell({ person: first, children }: { person: Person; children: ReactNode }) {
  const { user } = useUser();
  // The server's answer is shown first. Profile changes then show up straight away.
  const person = user ? { ...first, name: user.name, image: user.image } : first;
  const [menu, setMenu] = useState<{ open: boolean; opener?: HTMLElement }>({ open: false });
  const closeMenu = useCallback(() => setMenu((now) => ({ ...now, open: false })), []);
  const [searching, setSearching] = useState(false);
  const { data: stats } = useStats(person.role);
  const counts = waitingFor(person.role, stats);

  // The dashboard takes the colour of the latest purchase or the best seller.
  const hue = stats && "hue" in stats && stats.hue !== null ? stats.hue : BRAND_HUE;
  useEffect(() => {
    setHue(hue);
    return () => setHue(BRAND_HUE);
  }, [hue]);

  return (
    <div className="min-h-svh bg-paper lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] print:block print:bg-white">
      <a href="#content" className="sr-only z-50 bg-ink p-3 text-surface focus:not-sr-only focus:fixed">
        Skip to content
      </a>
      <aside className="night sticky top-0 hidden h-svh flex-col gap-6 overflow-y-auto bg-stage p-4 [scrollbar-width:thin] lg:flex print:hidden">
        <div className="px-3 pt-1.5">
          <Logo />
        </div>
        <SideMenu role={person.role} counts={counts} place="side" />
        <div className="mt-auto">
          <PersonCard person={person} />
        </div>
      </aside>

      <div className="min-w-0">
        <div className="night sticky top-0 z-30 flex h-16 items-center gap-2 bg-stage px-4 sm:px-8 print:hidden">
          <Logo className="lg:hidden" />
          <Link href="/" className="hidden items-center gap-2 font-medium text-dim hover:text-ink lg:inline-flex">
            <ArrowLeft className="size-4" aria-hidden /> <span className="brush-hover">Back to the shop</span>
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              aria-label="Go to a page or product"
              onClick={() => setSearching(true)}
              className="group/find flex h-11 items-center gap-2.5 rounded-full border-[2.5px] border-outline bg-[#fffaf0] text-char shadow-[-4px_4px_0_var(--outline)] transition-[translate,box-shadow] duration-150 hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[-6px_6px_0_var(--outline)] active:-translate-x-1 active:translate-y-1 active:shadow-none max-sm:w-11 max-sm:justify-center sm:w-56 sm:pr-2 sm:pl-1"
            >
              <Lens />
              <span className="text-[0.95rem] font-medium text-char/70 max-sm:hidden">Go to</span>
              <kbd className="ml-auto rounded-[0.45rem] border-2 border-b-[3px] border-char/25 px-1.5 py-0.5 font-sans text-xs font-semibold text-char/70 max-sm:hidden">Ctrl K</kbd>
            </button>
            <UserMenu />
          </div>
        </div>
        <main id="content" className="overflow-x-clip px-4 pt-6 pb-28 sm:px-8 lg:pb-14 print:p-0">
          {children}
        </main>
      </div>

      <TabBar role={person.role} counts={counts} onMenu={(opener) => setMenu({ open: true, opener })} />
      <MenuPanel {...menu} onClose={closeMenu} title="Dashboard menu" foot={<MenuAccount person={person} onPick={closeMenu} />}>
        {/* The rows reach a bit further out, so that their icons are in line with the name above. */}
        <div className="-mx-3">
          <SideMenu role={person.role} counts={counts} place="panel" onPick={closeMenu} />
          <Link href="/" className="mt-4 flex h-12 items-center gap-2.5 rounded-lg px-3 font-medium text-dim">
            <ArrowLeft className="size-5" aria-hidden /> Back to the shop
          </Link>
        </div>
      </MenuPanel>
      <CommandMenu role={person.role} counts={counts} open={searching} onOpenChange={setSearching} />
    </div>
  );
}
