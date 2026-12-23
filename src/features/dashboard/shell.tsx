"use client";

import { ArrowLeft, LogOut, Menu, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { RegionSwitch } from "@/components/layout/region-switch";
import { UserAvatar, UserMenu } from "@/components/layout/user-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Role } from "@/lib/auth/server";
import { useLogout, useUser } from "@/lib/auth/use-user";
import { BRAND_HUE, setHue } from "@/theme/hue";
import { CommandMenu } from "./command-menu";
import { activeItem, menus } from "./menu";
import { useStats } from "./use-stats";

interface Person {
  name: string;
  email: string;
  image?: string | null;
  role: Role;
}

function SideMenu({ role, onPick }: { role: Role; onPick?: () => void }) {
  const current = activeItem(role, usePathname());
  return (
    <nav aria-label="Dashboard" className="grid gap-6">
      {menus[role].map(({ title, items }, index) => (
        <div key={title ?? index}>
          {title && <h2 className="mb-1.5 px-3 text-sm font-bold">{title}</h2>}
          <ul className="grid gap-0.5">
            {items.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onPick}
                  aria-current={current?.href === href ? "page" : undefined}
                  className="flex items-center gap-3 rounded-md px-3 py-2.5 font-medium transition-colors hover:bg-ink/8 aria-[current=page]:bg-ink aria-[current=page]:text-surface"
                >
                  <Icon className="size-5 shrink-0" aria-hidden />
                  {label}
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
    <div className="flex items-center gap-3 rounded-lg bg-surface/70 p-3">
      <UserAvatar name={person.name} image={person.image} />
      <div className="min-w-0 flex-1">
        <p className="truncate leading-tight font-semibold">{person.name}</p>
        <p className="text-sm text-dim">{roleNames[person.role]}</p>
      </div>
      <Button variant="ghost" size="icon-sm" aria-label="Log out" onClick={logout}>
        <LogOut />
      </Button>
    </div>
  );
}

export function DashboardShell({ person: first, children }: { person: Person; children: ReactNode }) {
  const { user } = useUser();
  // The server's answer is shown first. Profile changes then show up straight away.
  const person = user ? { ...first, name: user.name, image: user.image } : first;
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const { data: stats } = useStats(person.role);

  // The dashboard takes the colour of the latest purchase or the best seller.
  const hue = stats && "hue" in stats && stats.hue !== null ? stats.hue : BRAND_HUE;
  useEffect(() => {
    setHue(hue);
    return () => setHue(BRAND_HUE);
  }, [hue]);

  return (
    <div className="min-h-svh bg-soft lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)]">
      <a href="#content" className="sr-only z-50 bg-ink p-3 text-surface focus:not-sr-only focus:fixed">
        Skip to content
      </a>
      <aside className="sticky top-0 hidden h-svh flex-col gap-6 overflow-y-auto night sky bg-stage p-4 lg:flex">
        <div className="px-3 pt-2">
          <Logo />
        </div>
        <SideMenu role={person.role} />
        <div className="mt-auto">
          <PersonCard person={person} />
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-line bg-surface/92 px-4 backdrop-blur-md sm:px-8">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label="Open dashboard menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[18rem] overflow-y-auto night bg-stage p-4">
              <SheetHeader className="px-3 pt-1 pb-0">
                <SheetTitle className="font-display text-xl">Dashboard</SheetTitle>
              </SheetHeader>
              <SideMenu role={person.role} onPick={() => setOpen(false)} />
              <div className="mt-auto">
                <PersonCard person={person} />
              </div>
            </SheetContent>
          </Sheet>
          <Link href="/" className="hidden items-center gap-2 font-medium underline-offset-4 hover:underline sm:inline-flex">
            <ArrowLeft className="size-4" aria-hidden /> Back to the shop
          </Link>
          <div className="ml-auto flex items-center gap-1.5">
            <Button variant="secondary" size="sm" onClick={() => setSearching(true)} className="font-normal text-dim">
              <Search /> Go to
              <kbd className="hidden rounded-sm bg-surface px-1.5 font-sans text-xs sm:inline">Ctrl K</kbd>
            </Button>
            <RegionSwitch />
            <UserMenu />
          </div>
        </header>
        <main id="content" className="px-4 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
      </div>
      <CommandMenu role={person.role} open={searching} onOpenChange={setSearching} />
    </div>
  );
}
