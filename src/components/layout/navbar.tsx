"use client";

import { ChevronDown, ShoppingBag } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Logo } from "@/components/brand/logo";
import { Lens } from "@/components/shared/lens";
import { Button } from "@/components/ui/button";
import { useShop } from "@/features/products/use-shop";
import { loadSheet, SearchBar, useWarmSearch } from "@/features/search/search-bar";
import { dashboardOf, rememberVisitor, useUser } from "@/lib/auth/use-user";
import { cn } from "@/lib/utils";
import { Stroke, type NavItem } from "./stroke";

// Fetched when somebody is about to use them, so the pages themselves stay light.
const loadPanel = () => import("./products-panel");
const loadPhoneMenu = () => import("./phone-menu");
const loadUserMenu = () => import("./user-menu");
const ProductsPanel = dynamic(loadPanel);
const PhoneMenu = dynamic(loadPhoneMenu);
const UserMenu = dynamic(loadUserMenu, { loading: () => <span className="block size-11 rounded-full bg-ink/12" /> });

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
  <div className={cn("hidden items-center gap-3 pl-1 sm:flex", className)}>
    <Button asChild variant="outline" className={button}>
      <Link href="/login">Login</Link>
    </Button>
    <Button asChild className={button}>
      <Link href="/register">Register</Link>
    </Button>
  </div>
);

const HERO_SEARCH = "#content form[role=search]";

/** How the parts slide when the pill comes and goes. */
const slide = "will-change-[translate] motion-safe:[transition:translate_360ms_cubic-bezier(0.3,0.9,0.3,1)]";

/** The search takes the place of these. When it closes, each one is back `--after` the lens has gone past it. */
const hides =
  "finds:opacity-0 motion-safe:[transition:translate_360ms_cubic-bezier(0.3,0.9,0.3,1),opacity_220ms_var(--after)] motion-safe:finds:[transition:translate_360ms_cubic-bezier(0.3,0.9,0.3,1),opacity_100ms]";

/** Where the pill is, and how wide. */
const size = "[--pill:min(100cqw-1rem,66rem)] sm:[--pill:min(100cqw-2.5rem,66rem)] lg:[--pill:min(100cqw-3rem,66rem)]";
const place = "absolute top-2 left-1/2 h-14 w-(--pill) -translate-x-1/2 lg:top-3 lg:h-15";

/** What the pill looks like. */
const pill = "absolute inset-y-0 border-y-3 border-[oklch(0.17_0.006_var(--h))] bg-[#fffaf0] bg-clip-padding shadow-[-4px_4px_0_oklch(0.17_0.006_var(--h))] lg:shadow-[-5px_5px_0_oklch(0.17_0.006_var(--h))]";

/** One of its three pieces. The one on the right lies lowest, so no piece throws its shadow on another one. Once they have arrived, the whole pill takes their place, as you could see the joints on some screens. */
const piece = cn(
  pill,
  "will-change-[translate] motion-safe:[transition:translate_360ms_cubic-bezier(0.3,0.9,0.3,1)] floats:opacity-0 motion-safe:floats:[transition:translate_360ms_cubic-bezier(0.3,0.9,0.3,1),opacity_0s_360ms]",
);

/**
 * On top of the page the menu is as wide as the page. As soon as you scroll, it becomes a small pill. Nothing in it changes its size for that:
 * the links slide in from the left, the buttons from the right, and the pill under them is made of two ends and a middle that slide together.
 * Sliding and fading is what a browser does like moving pictures, so it stays smooth on a slow phone too. Never animate a width or a height here.
 */
export function Navbar() {
  // Vercel calls the home page "/index" when it refreshes the saved copy.
  const path = usePathname().replace(/^\/index$/, "/");
  const { user, loading } = useUser();
  const { cart, canShop } = useShop();
  const [phone, setPhone] = useState<{ open: boolean; opener: HTMLElement }>();
  // The page the search is open on. On the next page it is closed again.
  const [searched, setSearched] = useState<string>();
  const finding = searched === path;
  const warmSearch = useWarmSearch();
  const header = useRef<HTMLElement>(null);
  const finder = useRef<HTMLButtonElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  // The search in the hero has gone up, out of sight.
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (!loading) rememberVisitor(user?.role);
  }, [loading, user?.role]);
  // On phones the menu is one tap away, so it is fetched as soon as nothing else is going on.
  useEffect(() => {
    if (matchMedia("(min-width: 64rem)").matches) return document.documentElement.dataset.visitor === "guest" ? undefined : void loadUserMenu();
    const wait = setTimeout(() => {
      void loadPhoneMenu();
      void loadSheet();
    }, 2500);
    return () => clearTimeout(wait);
  }, []);

  const links: NavItem[] = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Products" },
    ...(user ? [{ href: dashboardOf(user.role), label: "Dashboard" }] : []),
    ...(user?.role === "seller" || user?.role === "admin" ? [] : [{ href: "/become-a-seller", label: "Become a Seller" }]),
  ];
  const home = path === "/";
  // Products has a big search box of its own. So has the home page, and there this one comes once that is out of sight.
  const quickSearch = path !== "/explore";
  const early = home && !past;
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const closePhone = () => setPhone((now) => now && { ...now, open: false });
  const stopFinding = (back?: boolean) => {
    flushSync(() => setSearched(undefined));
    if (back) finder.current?.focus({ preventScroll: true });
  };

  // The search needs the pill, also on top of the page.
  useLayoutEffect(() => {
    header.current?.toggleAttribute("data-floats", finding || scrollY > 12);
  }, [finding]);
  useEffect(() => {
    const own = home && document.querySelector(HERO_SEARCH);
    if (!own) return;
    // Further down than the window counts as in sight too: only what has gone up is past.
    const watch = new IntersectionObserver(([entry]) => setPast(!entry!.isIntersecting), { rootMargin: "0px 0px 99999px" });
    watch.observe(own);
    return () => watch.disconnect();
  }, [home]);
  // The / key opens the search, or goes to the one in the hero.
  useEffect(() => {
    if (!quickSearch) return;
    const onKey = (event: KeyboardEvent) => {
      const { target } = event;
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) || document.querySelector("[role=dialog]")) return;
      event.preventDefault();
      if (early) document.querySelector<HTMLInputElement>(`${HERO_SEARCH} input`)?.focus();
      else setSearched(path);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [quickSearch, early, path]);

  return (
    <>
      {/* On the home page the sky runs behind the menu. The other pages have this strip, which stays behind when the menu starts to float. */}
      {!home && <div aria-hidden className="night absolute inset-x-0 top-0 h-18 bg-stage" />}
      {/* Lies over the page while the menu is a search field. */}
      <div aria-hidden data-veil className={cn("fixed inset-0 z-39 bg-char/50 transition-[opacity,visibility] duration-200", !finding && "invisible opacity-0")} />
      {/* The header keeps its height, so nothing on the page moves. Beside the pill you can click what is behind it. The early script in the root layout marks it with `data-floats`. */}
      <header ref={header} id="site-menu" data-find={finding || undefined} suppressHydrationWarning className="pointer-events-none sticky top-0 z-40 @container h-18">
        {/*
          --out: how much further out the ends of the pill start. --left and --right: how far the links and the buttons slide in.
          `!`: on the pill these win over the colours of the night.
        */}
        <div className={cn(size, "night relative mx-auto flex h-18 w-[min(100%,84rem)] items-center gap-2 px-5 [--bar:var(--stage)] [--down:0px] [--drop:1.125rem] [--edge:var(--outline)] [--left:calc(var(--out)-4px)] [--out:calc((min(100cqw,84rem)-var(--pill))/2)] [--rest:-4px_4px_0_var(--edge)] [--right:calc(var(--out)-6px)] [--rise:-6px_6px_0_var(--edge)] motion-safe:[transition:color_0s_35ms] sm:gap-6 sm:px-8 sm:[--left:calc(var(--out)-8px)] sm:[--right:calc(var(--out)-22px)] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:[--down:6px] lg:[--left:calc(var(--out)-6px)] lg:[--right:calc(var(--out)-24px)] xl:[--left:calc(var(--out)-4px)] floats:[--bar:#fffaf0] floats:[--brand:oklch(0.49_0.16_var(--h))]! floats:[--drop:1.6rem] floats:[--ink:var(--char)]! floats:[--outline:var(--char)]! floats:[--rest:0_0_0_transparent] floats:[--rise:-4px_4px_0_var(--edge)]")}>
          <div
            aria-hidden
            className={cn(place, "-z-1 -translate-y-(--down) opacity-0 will-change-[translate] motion-safe:[transition:translate_360ms_cubic-bezier(0.3,0.9,0.3,1),opacity_180ms] floats:pointer-events-auto floats:translate-y-0 floats:opacity-100")}
          >
            <span className={cn(piece, "right-0 w-[45%] translate-x-(--out) rounded-r-full border-r-3 floats:translate-x-0")} />
            <span className={cn(piece, "inset-x-[27%]")} />
            <span className={cn(piece, "left-0 w-[45%] -translate-x-(--out) rounded-l-full border-l-3 floats:translate-x-0")} />
            <span className={cn(pill, "inset-x-0 rounded-full border-x-3 opacity-0 floats:opacity-100 motion-safe:floats:[transition:opacity_0s_360ms]")} />
          </div>
          <div inert={finding} className="contents">
            <nav aria-label="Main" className={cn(slide, hides, "[--after:60ms] strokes pointer-events-auto -ml-3 hidden items-center gap-1 justify-self-start lg:flex xl:-ml-4 floats:translate-x-(--left) floats:translate-y-(--down)")}>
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

            <Logo short className={cn(slide, hides, "[--after:60ms] pointer-events-auto lg:[--after:120ms] floats:translate-x-(--left) lg:floats:translate-x-0 lg:floats:translate-y-(--down)")} />

            <div className={cn(slide, "pointer-events-auto -mr-2 ml-auto flex items-center sm:mr-0 sm:gap-1.5 lg:justify-self-end floats:-translate-x-(--right) floats:translate-y-(--down)")}>
              {quickSearch && (
                <button
                  ref={finder}
                  type="button"
                  aria-label="Search"
                  aria-expanded={finding}
                  aria-keyshortcuts="/"
                  onPointerEnter={warmSearch}
                  onClick={() => flushSync(() => setSearched(path))}
                  className={cn("group/find grid size-11 place-items-center rounded-full outline-none transition-[opacity,scale,visibility] duration-200 lg:mr-2", early && "invisible scale-60 opacity-0")}
                >
                  <span ref={lens} className="rounded-full outline-offset-3 outline-brand group-focus-visible/find:outline-2 finds:opacity-0">
                    <Lens className="size-8.5 lg:size-9" />
                  </span>
                </button>
              )}
              <div className={cn(hides, "flex items-center [--after:190ms] sm:gap-1.5")}>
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
                      <UserMenu drop={() => (header.current?.hasAttribute("data-floats") ? 22 : 16)} />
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
                  onClick={(event) => setPhone({ open: true, opener: event.currentTarget })}
                  className="grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/8 lg:hidden"
                >
                  <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="size-6">
                    <path d="M4 8h16M4 16h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Not inside the part above: its colours change with the pill, and then the browser would go through all answers too. */}
        {quickSearch && (
          <div className={cn(size, "absolute inset-x-0 top-0")}>
            <SearchBar key={path} open={finding} from={lens} onClose={stopFinding} className={place} />
          </div>
        )}
        {phone && <PhoneMenu {...phone} links={links} isActive={isActive} onClose={closePhone} />}
      </header>
    </>
  );
}
