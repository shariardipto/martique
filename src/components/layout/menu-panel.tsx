"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useEffect, type CSSProperties, type ReactNode, type RefObject } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import type { Role } from "@/lib/auth/server";
import { useLogout } from "@/lib/auth/use-user";
import { roleNames, UserAvatar } from "./user-avatar";

/** The middle of the button, counted from the right edge, where the menu is. */
function middleOf(button?: HTMLElement | null) {
  if (!button) return "calc(100% - 2.1rem) 2.25rem";
  const { left, top, width, height } = button.getBoundingClientRect();
  return `calc(100% - ${document.documentElement.clientWidth - left - width / 2}px) ${top + height / 2}px`;
}

interface MenuPanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Gets the focus when the menu opens. Without it, the menu itself does. */
  first?: RefObject<HTMLElement | null>;
  /** The button the menu grows out of. It gets the focus back when the menu closes. */
  opener?: HTMLElement | null;
  /** Always in sight, under the links. */
  foot?: ReactNode;
  children: ReactNode;
}

/** The frame of both menus on phones and tablets, of the shop and of the dashboard: name on top, links, and the account at the bottom. */
export function MenuPanel({ open, onClose, title, first, opener, foot, children }: MenuPanelProps) {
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
        <Dialog.Overlay className="fixed inset-0 z-50 data-[state=closed]:animate-[fade-out_220ms_ease-in_forwards] data-[state=open]:animate-[fade-in_260ms_ease-out] sm:bg-black/55" />
        <Dialog.Content
          data-lenis-prevent
          aria-describedby={undefined}
          style={{ "--at": middleOf(opener) } as CSSProperties}
          className="night fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-stage outline-none data-[state=closed]:animate-[menu-out_260ms_ease-in_forwards] data-[state=open]:animate-[menu-in_480ms_cubic-bezier(0.3,0.7,0.2,1)] sm:w-[25rem] sm:border-l-[3px] sm:border-outline"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            (first?.current ?? (event.currentTarget as HTMLElement | null))?.focus();
          }}
          onCloseAutoFocus={(event) => {
            if (!opener) return;
            event.preventDefault();
            opener.focus({ preventScroll: true });
          }}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <div className="flex h-18 shrink-0 items-center px-5" onClick={(event) => (event.target as HTMLElement).closest("a") && onClose()}>
            <Logo />
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu" className="-mr-2.5 ml-auto">
                {/* The lines of the menu button turn into a cross. */}
                <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="size-6 [&_path]:origin-center [&_path]:[transform-box:view-box]">
                  <path d="M4 12h16" className="rotate-45 motion-safe:animate-[line-down_420ms_ease-out]" />
                  <path d="M4 12h16" className="-rotate-45 motion-safe:animate-[line-up_420ms_ease-out]" />
                </svg>
              </Button>
            </Dialog.Close>
          </div>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pt-1 pb-6">{children}</div>
          {foot && <div className="shrink-0 border-t-2 border-ink/12 px-5 pt-3.5 pb-[max(0.9rem,env(safe-area-inset-bottom))]">{foot}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Who is logged in, at the bottom of the menu. */
export function MenuAccount({ person, onPick }: { person: { name: string; image?: string | null; role: Role }; onPick: () => void }) {
  const logout = useLogout();
  return (
    <div className="flex items-center gap-2">
      <Link href={`/dashboard/${person.role}/profile`} onClick={onPick} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg">
        <UserAvatar name={person.name} image={person.image} className="size-11" />
        <span className="min-w-0">
          <span className="line-clamp-2 leading-tight font-semibold">{person.name}</span>
          <span className="block text-sm text-dim">
            {roleNames[person.role]}
            <span className="sr-only">, your profile</span>
          </span>
        </span>
      </Link>
      <Button variant="ghost" size="sm" className="-mr-2.5 shrink-0 gap-2 px-2.5 text-[0.95rem]" onClick={() => (onPick(), logout())}>
        <LogOut aria-hidden /> Log out
      </Button>
    </div>
  );
}
