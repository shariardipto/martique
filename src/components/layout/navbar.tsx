"use client";

import { ChevronDown, Search, ShoppingBag } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useShop } from "@/features/products/use-shop";
import { QuickSearch } from "@/features/search/quick-search";
import { dashboardOf, rememberVisitor, useUser } from "@/lib/auth/use-user";
import { cn } from "@/lib/utils";
import type { PhoneView } from "./phone-menu";
import { Stroke, type NavItem } from "./stroke";
import { UserMenu } from "./user-menu";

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
            "absolute top-full -left-2 origin-[6rem_0] pt-(--drop) transition-[opacity,transform,visibility] duration-200 ease-out starting:-translate-y-2 starting:scale-97 starting:opacity-0",
            !open && "invisible -translate-y-2 scale-97 opacity-0",
          )}
        >
          <ProductsPanel onPick={() => turn(false)} />
        </div>
      )}
    </div>
  );
}

/** The bar decides how the buttons lie on it. On the pill they are flat, as the pill has a shadow itself, and rise a little when you point at them. */
const button = "not-hover:not-active:shadow-(--rest) hover:not-active:shadow-(--rise)";

const Bag = ({ count = 0, className }: { count?: number; className?: string }) => (
  <Button asChild variant="ghost" size="icon" className={cn("group/bag relative text-inherit", className)} data-cart>
    <Link href="/cart" aria-label={count ? `Cart, ${count} ${count === 1 ? "product" : "products"}` : "Cart"}>
      <ShoppingBag className="size-5.5 transition-transform duration-300 group-hover/bag:-rotate-8" />
      {count > 0 && (
        // A new number is a new element, so it jumps.
        <span key={count} className="absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full border-2 border-(--bar) bg-pop px-1 text-[0.7rem] leading-none font-bold text-char motion-safe:animate-[pop-in_360ms_cubic-bezier(0.3,1.8,0.5,1)]">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  </Button>
);

const JoinButtons = ({ className }: { className?: string }) => (
  <div className={cn("hidden items-center gap-3 pl-1 sm:flex floats:gap-2.5", className)}>
    <Button asChild variant="outline" className={button}>
      <Link href="/login">Login</Link>
    </Button>
    <Button asChild className={button}>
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
  const [floats, setFloats] = useState(false);
  const [pastSearch, setPastSearch] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Set by the early script in the root layout, just before this.
      setFloats(document.documentElement.hasAttribute("data-floats"));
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
    <>
      {/* On the home page the sky runs behind the menu. The other pages have this strip, which stays behind when the menu starts to float. */}
      {!home && <div aria-hidden className="night absolute inset-x-0 top-0 h-18 bg-stage" />}
      {/* The header keeps its height, so nothing on the page moves. Beside the pill you can click what is behind it. */}
      <header className="pointer-events-none sticky top-0 z-40 h-18">
        {/* `!`: on the pill these win over the colours of the night. */}
        <div className="night pointer-events-auto relative mx-auto flex h-18 w-[min(100%,84rem)] items-center gap-2 px-5 [--bar:var(--stage)] [--drop:1.125rem] [--edge:var(--outline)] [--pull:450ms_cubic-bezier(0.3,0.9,0.3,1)] [--rest:-4px_4px_0_var(--edge)] [--rise:-6px_6px_0_var(--edge)] [transition:width_var(--pull),height_var(--pull),translate_var(--pull),padding_var(--pull),color_100ms_40ms] sm:gap-6 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] floats:h-14 floats:w-[min(100%-1rem,66rem)] floats:translate-y-2 floats:pr-1.5 floats:pl-4 floats:[--bar:#fffaf0] floats:[--brand:oklch(0.49_0.16_var(--h))]! floats:[--drop:1.6rem] floats:[--ink:var(--char)]! floats:[--outline:var(--char)]! floats:[--rest:0_0_0_transparent] floats:[--rise:-4px_4px_0_var(--edge)] sm:floats:w-[min(100%-2.5rem,66rem)] sm:floats:pr-2.5 sm:floats:pl-6 lg:floats:h-15 lg:floats:w-[min(100%-3rem,66rem)] lg:floats:translate-y-3 lg:floats:px-2">
          <span
            aria-hidden
            className="absolute inset-0 -z-1 scale-y-90 rounded-full border-3 border-[oklch(0.17_0.006_var(--h))] bg-[#fffaf0] opacity-0 shadow-[-4px_4px_0_oklch(0.17_0.006_var(--h))] transition-[opacity,scale] duration-200 lg:shadow-[-5px_5px_0_oklch(0.17_0.006_var(--h))] floats:scale-y-100 floats:opacity-100"
          />
          <nav aria-label="Main" className="strokes -ml-3 hidden items-center gap-1 justify-self-start [transition:margin_var(--pull)] lg:flex xl:-ml-4 floats:ml-1.5 xl:floats:ml-1">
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

          <div className="-mr-2 ml-auto flex items-center sm:mr-0 sm:gap-1.5 lg:justify-self-end floats:mr-0">
            {quickSearch && (
              <>
                <QuickSearch grows={Boolean(user)} className={cn("mr-2.5 hidden lg:block", home && "motion-safe:animate-[drop-in_260ms_ease-out]")} />
                <Button variant="ghost" size="icon" className="text-inherit lg:hidden" aria-label="Search" onPointerDown={() => void loadPhoneMenu()} onClick={(event) => openPhone("search", event.currentTarget)}>
                  <Search className="size-5.5" />
                </Button>
              </>
            )}
            {/* Until the login is known, the last visit says what is most likely shown here (`.for-…` in globals.css). */}
            {loading ? (
              <>
                <Bag className="for-member for-shopper" />
                <span className="for-member hidden size-11 rounded-full bg-ink/15 lg:block" />
                <JoinButtons className="for-guest" />
              </>
            ) : user ? (
              <>
                {canShop && <Bag count={cart.length} />}
                <span className="hidden lg:block">
                  <UserMenu drop={floats ? 22 : 16} />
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
              className="grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/8 lg:hidden"
            >
              <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="size-6">
                <path d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>
        </div>
        {phone && <PhoneMenu {...phone} links={links} isActive={isActive} onClose={closePhone} />}
      </header>
    </>
  );
}
