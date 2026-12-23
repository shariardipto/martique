"use client";

import { ArrowLeft, LogOut, Menu, Search } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { UserAvatar, UserMenu } from "@/components/layout/user-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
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
  /** The menu is on the page twice: beside it, and in the sheet on phones. */
  place: "side" | "sheet";
  onPick?: () => void;
}

function SideMenu({ role, counts, place, onPick }: SideMenuProps) {
  const current = activeItem(role, usePathname());
  return (
    <nav aria-label="Dashboard" className="grid gap-5">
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
                  className="group relative flex h-11 items-center gap-2.5 rounded-lg px-3 font-medium transition-colors hover:bg-ink/8 aria-[current=page]:font-semibold aria-[current=page]:text-char"
                >
                  {current?.href === href && (
                    <motion.span
                      layoutId={`${place}-here`}
                      aria-hidden
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg border-[2.5px] border-outline bg-pop shadow-[-4px_4px_0_var(--outline)]"
                    />
                  )}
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

const roleNames: Record<Role, string> = { buyer: "Buyer", seller: "Seller", admin: "Admin" };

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
function TabBar({ role, counts, onMenu }: { role: Role; counts: Record<string, number>; onMenu: () => void }) {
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
      <button type="button" aria-label="Open dashboard menu" onClick={onMenu} aria-current={current && !current.tab ? "page" : undefined} className={place}>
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
  const [open, setOpen] = useState(false);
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
      <motion.aside layoutScroll className="night sticky top-0 hidden h-svh flex-col gap-6 overflow-y-auto bg-stage p-4 [scrollbar-width:thin] lg:flex print:hidden">
        <div className="px-3 pt-1.5">
          <Logo />
        </div>
        <SideMenu role={person.role} counts={counts} place="side" />
        <div className="mt-auto">
          <PersonCard person={person} />
        </div>
      </motion.aside>

      <div className="min-w-0">
        <div className="night sticky top-0 z-30 flex h-16 items-center gap-2 bg-stage px-4 sm:px-8 print:hidden">
          <Logo className="lg:hidden" />
          <Link href="/" className="hidden items-center gap-2 font-medium text-dim underline-offset-4 hover:text-ink hover:underline lg:inline-flex">
            <ArrowLeft className="size-4" aria-hidden /> Back to the shop
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              aria-label="Go to a page or product"
              onClick={() => setSearching(true)}
              className="flex h-10 items-center gap-2.5 rounded-full bg-[#fffaf0] text-char transition-shadow hover:shadow-[0_0_0_3px_var(--pop)] max-sm:w-10 max-sm:justify-center sm:w-56 sm:pr-2 sm:pl-4"
            >
              <Search className="size-4.5" aria-hidden />
              <span className="text-char/70 max-sm:hidden">Go to</span>
              <kbd className="ml-auto rounded-full bg-char/8 px-2.5 py-1 font-sans text-xs font-medium max-sm:hidden">Ctrl K</kbd>
            </button>
            <UserMenu />
          </div>
        </div>
        <main id="content" className="overflow-x-clip px-4 pt-6 pb-28 sm:px-8 lg:pb-14 print:p-0">
          {children}
        </main>
      </div>

      <TabBar role={person.role} counts={counts} onMenu={() => setOpen(true)} />
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="night w-[18.5rem] gap-5 overflow-y-auto border-r-[3px] border-outline bg-stage p-4">
          <SheetHeader className="px-3 pt-1 pb-0">
            <SheetTitle className="font-groovy text-2xl tracking-normal">Dashboard</SheetTitle>
          </SheetHeader>
          <SideMenu role={person.role} counts={counts} place="sheet" onPick={() => setOpen(false)} />
          <Link href="/" className="flex items-center gap-3 px-3 font-medium underline-offset-4 hover:underline">
            <ArrowLeft className="size-5" aria-hidden /> Back to the shop
          </Link>
          <div className="mt-auto">
            <PersonCard person={person} />
          </div>
        </SheetContent>
      </Sheet>
      <CommandMenu role={person.role} counts={counts} open={searching} onOpenChange={setSearching} />
    </div>
  );
}
