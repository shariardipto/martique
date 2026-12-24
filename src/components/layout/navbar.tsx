"use client";

import { ChevronDown, Search, ShoppingBag } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { useShop } from "@/features/products/use-shop";
import { QuickSearch } from "@/features/search/quick-search";
import { dashboardOf, rememberVisitor, useUser } from "@/lib/auth/use-user";
import { cn } from "@/lib/utils";
import type { PhoneView } from "./phone-menu";
import { Stroke, type NavItem } from "./stroke";
import { UserAvatar, UserMenu } from "./user-menu";

// Fetched when somebody is about to use them, so the pages themselves stay light.
const loadPanel = () => import("./products-panel");
const loadPhoneMenu = () => import("./phone-menu");
const ProductsPanel = dynamic(loadPanel);
const PhoneMenu = dynamic(loadPhoneMenu);

const link = "relative inline-flex items-center rounded-md px-3 py-1.5 text-[1.05rem] font-medium whitespace-nowrap xl:px-4";

/** "Products" goes to the Products page. Pointing at it, or its small arrow, opens the panel with all product types. */
function ProductsLink({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLButtonElement>(null);
  const wait = useRef(0);

  const turn = (next: boolean, after = 0) => {
    clearTimeout(wait.current);
    wait.current = window.setTimeout(() => {
      if (next) setAsked(true);
      setOpen(next);
    }, after);
  };
  useEffect(() => () => clearTimeout(wait.current), []);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => !box.current?.contains(event.target as Node) && setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      clearTimeout(wait.current);
      setOpen(false);
      if (box.current?.contains(document.activeElement)) arrow.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div
      ref={box}
      className="relative flex items-center"
      onPointerEnter={(event) => {
        void loadPanel();
        if (event.pointerType === "mouse") turn(true, 110);
      }}
      onPointerLeave={(event) => event.pointerType === "mouse" && turn(false, 200)}
      onBlur={(event) => event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && turn(false)}
    >
      <Link href="/explore" aria-current={active ? "page" : undefined} data-open={open || undefined} onClick={() => turn(false)} className={cn(link, "pr-1 xl:pr-1")}>
        <span className="relative">
          Products
          <Stroke className="-bottom-2 h-2" />
        </span>
      </Link>
      <button
        ref={arrow}
        type="button"
        aria-label="All product types"
        aria-expanded={open}
        aria-controls="product-types"
        onFocus={() => void loadPanel()}
        // A mouse has already opened it by pointing, so its click doesn't close it again.
        onClick={(event) => turn(event.detail > 0 && matchMedia("(hover: hover)").matches ? true : !open)}
        className="grid size-7 place-items-center rounded-full transition-colors hover:bg-ink/10"
      >
        <ChevronDown className={cn("size-4.5 transition-transform duration-300", open && "-rotate-180")} strokeWidth={2.4} aria-hidden />
      </button>
      {asked && (
        <div
          id="product-types"
          inert={!open}
          className={cn(
            "absolute top-full -left-2 origin-[6rem_0] pt-4.5 transition-[opacity,transform,visibility] duration-200 ease-out starting:-translate-y-2 starting:scale-97 starting:opacity-0",
            !open && "invisible -translate-y-2 scale-97 opacity-0",
          )}
        >
          <ProductsPanel onPick={() => turn(false)} />
        </div>
      )}
    </div>
  );
}

const Bag = ({ count = 0, className }: { count?: number; className?: string }) => (
  <Button asChild variant="ghost" size="icon" className={cn("group/bag relative", className)} data-cart>
    <Link href="/cart" aria-label={count ? `Cart, ${count} ${count === 1 ? "product" : "products"}` : "Cart"}>
      <ShoppingBag className="size-5.5 transition-transform duration-300 group-hover/bag:-rotate-8" />
      {count > 0 && (
        // A new number is a new element, so it jumps.
        <span key={count} className="absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full border-2 border-stage bg-pop px-1 text-[0.7rem] leading-none font-bold text-char motion-safe:animate-[pop-in_360ms_cubic-bezier(0.3,1.8,0.5,1)]">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  </Button>
);

const JoinButtons = ({ className }: { className?: string }) => (
  <div className={cn("hidden items-center gap-3 pl-1 sm:flex", className)}>
    <Button asChild variant="outline">
      <Link href="/login">Login</Link>
    </Button>
    <Button asChild>
      <Link href="/register">Register</Link>
    </Button>
  </div>
);

export function Navbar() {
  // Vercel calls the home page "/index" when it refreshes the saved copy.
  const path = usePathname().replace(/^\/index$/, "/");
  const { user, loading } = useUser();
  const { cart, canShop } = useShop();
  const [phone, setPhone] = useState<{ open: boolean; view: PhoneView; opener: HTMLElement }>();
  const [scrolled, setScrolled] = useState(false);
  const [pastSearch, setPastSearch] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setPastSearch(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!loading) rememberVisitor(user?.role);
  }, [loading, user?.role]);
  // On phones the menu is one tap away, so it is fetched as soon as nothing else is going on.
  useEffect(() => {
    if (matchMedia("(min-width: 64rem)").matches) return;
    const wait = setTimeout(loadPhoneMenu, 2500);
    return () => clearTimeout(wait);
  }, []);

  const links: NavItem[] = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Products" },
    ...(user ? [{ href: dashboardOf(user.role), label: "Dashboard" }] : []),
    ...(user?.role === "seller" || user?.role === "admin" ? [] : [{ href: "/become-a-seller", label: "Become a Seller" }]),
  ];
  const home = path === "/";
  // Home and Products have a big search box of their own.
  const quickSearch = home ? pastSearch : path !== "/explore";
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const openPhone = (view: PhoneView, opener: HTMLElement) => setPhone({ open: true, view, opener });
  const closePhone = useCallback(() => setPhone((now) => now && { ...now, open: false }), []);

  return (
    <header
      className={cn(
        "night sticky top-0 z-40 transition-[background-color,box-shadow] duration-300",
        // On the home page the sky runs behind the menu.
        home && !scrolled ? "bg-transparent" : "bg-stage",
        scrolled && "shadow-[0_3px_0_var(--outline)]",
      )}
    >
      <div className={cn(container, "flex h-18 items-center gap-2 sm:gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]")}>
        <nav aria-label="Main" className="strokes -ml-3 hidden items-center gap-1 justify-self-start lg:flex xl:-ml-4">
          <Link href="/" aria-current={home ? "page" : undefined} className={link}>
            <span className="relative">
              Home
              <Stroke className="-bottom-2 h-2" />
            </span>
          </Link>
          <ProductsLink active={isActive("/explore")} />
          {(user || loading) && (
            <Link href={user ? dashboardOf(user.role) : "/dashboard"} prefetch={user ? undefined : false} className={cn(link, loading && "for-member")}>
              <span className="relative">
                Dashboard
                <Stroke className="-bottom-2 h-2" />
              </span>
            </Link>
          )}
        </nav>

        <Logo short />

        <div className="-mr-2 ml-auto flex items-center sm:mr-0 sm:gap-1.5 lg:justify-self-end">
          {quickSearch && (
            <>
              <QuickSearch className="mr-1.5 hidden lg:block" />
              {/* The smallest phones have no room for it beside the bag. The menu has the same search. */}
              <Button variant="ghost" size="icon" className={cn("lg:hidden", user && "max-[22.4rem]:hidden")} aria-label="Search" onPointerDown={() => void loadPhoneMenu()} onClick={(event) => openPhone("search", event.currentTarget)}>
                <Search className="size-5.5" />
              </Button>
            </>
          )}
          {/* Until the login is known, the last visit says what is most likely shown here (`.for-…` in globals.css). */}
          {loading ? (
            <>
              <Bag className="for-member for-shopper" />
              <span className="for-member hidden size-10 rounded-full bg-ink/15 lg:block" />
              <JoinButtons className="for-guest" />
            </>
          ) : user ? (
            <>
              {canShop && <Bag count={cart.length} />}
              <span className="hidden lg:block">
                <UserMenu />
              </span>
            </>
          ) : (
            <JoinButtons />
          )}
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={Boolean(phone?.open)}
            onPointerDown={() => void loadPhoneMenu()}
            onClick={(event) => openPhone("menu", event.currentTarget)}
            className="flex h-11 items-center rounded-full px-2.5 transition-colors hover:bg-ink/8 lg:hidden"
          >
            {loading && <span className="for-member mr-1.5 -ml-2 block size-9 rounded-full bg-ink/15" />}
            {user && <UserAvatar name={user.name} image={user.image} className="mr-1.5 -ml-2 size-9" />}
            <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="size-6">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>
      {phone && <PhoneMenu {...phone} links={links} isActive={isActive} onClose={closePhone} />}
    </header>
  );
}
