"use client";

import { Menu, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { SearchForm } from "@/components/shared/search-form";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useShop } from "@/features/products/use-shop";
import { dashboardOf, useLogout, useUser } from "@/lib/auth/use-user";
import { cn } from "@/lib/utils";
import { UserMenu } from "./user-menu";

export function Navbar() {
  // Vercel calls the home page "/index" when it refreshes the saved copy.
  const path = usePathname().replace(/^\/index$/, "/");
  const { user, loading } = useUser();
  const logout = useLogout();
  const { cart, canShop } = useShop();
  const [open, setOpen] = useState(false);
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

  const links: { href: string; label: string; menuOnly?: boolean }[] = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Products" },
    ...(user?.role === "seller" || user?.role === "admin"
      ? []
      : [{ href: "/become-a-seller", label: "Become a Seller", menuOnly: true }]),
    ...(user ? [{ href: dashboardOf(user.role), label: "Dashboard" }] : []),
  ];
  const home = path === "/";
  // Home and Explore have a big search box of their own.
  const quickSearch = home ? pastSearch : path !== "/explore";
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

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
        <nav aria-label="Main" className="-ml-3 hidden items-center gap-1 justify-self-start lg:flex">
          {links.filter(({ menuOnly }) => !menuOnly).map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className="rounded-full px-3 py-1.5 text-[1.05rem] font-medium whitespace-nowrap underline-offset-[7px] hover:underline aria-[current=page]:underline aria-[current=page]:decoration-pop aria-[current=page]:decoration-3 xl:px-4"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Logo short />

        <div className="-mr-2 ml-auto flex items-center sm:mr-0 sm:gap-1.5 lg:justify-self-end">
          {quickSearch && <SearchForm compact className="mr-1.5 hidden w-40 lg:flex xl:w-56" />}
          {user && canShop && (
            <Button asChild variant="ghost" size="icon" className="relative" data-cart>
              <Link href="/cart" aria-label={cart.length ? `Cart, ${cart.length} products` : "Cart"}>
                <ShoppingBag className="size-5" />
                {cart.length > 0 && (
                  <span className="absolute top-1 right-1 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-ink px-1 text-[0.7rem] text-surface">
                    {cart.length}
                  </span>
                )}
              </Link>
            </Button>
          )}
          {loading ? (
            <Skeleton className="size-10 rounded-full bg-ink/10" />
          ) : user ? (
            <UserMenu />
          ) : (
            <div className="hidden items-center gap-3 sm:flex">
              <Button asChild variant="outline">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Register</Link>
              </Button>
            </div>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[19rem] night bg-stage">
              <SheetHeader>
                <SheetTitle className="font-display">Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-4">
                {links.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(href) ? "page" : undefined}
                    className="border-b border-ink/15 py-3.5 font-display text-xl font-bold aria-[current=page]:underline"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 grid gap-3 px-4">
                {user ? (
                  <Button variant="outline" onClick={() => (setOpen(false), logout())}>
                    Log out
                  </Button>
                ) : (
                  <>
                    <Button asChild onClick={() => setOpen(false)}>
                      <Link href="/register">Register</Link>
                    </Button>
                    <Button asChild variant="outline" onClick={() => setOpen(false)}>
                      <Link href="/login">Login</Link>
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
