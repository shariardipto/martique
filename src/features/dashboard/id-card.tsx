"use client";

import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";
import { UserAvatar } from "@/components/layout/user-avatar";
import { cn } from "@/lib/utils";

interface IdCardProps {
  name: string;
  image?: string | null;
  email: string;
  role: string;
  className?: string;
  /** What else is on the card. */
  children?: ReactNode;
}

/** The member card from the register page, now with a real member on it. */
export function IdCard({ name, image, email, role, className, children }: IdCardProps) {
  return (
    <section aria-label="Member card" className={cn("overflow-hidden rounded-[1.5rem] bg-[#fffaf0] sticker", className)}>
      <div className="flex h-13 items-center justify-between border-b-[3px] border-outline bg-linear-to-br from-[oklch(0.88_0.1_var(--h))] to-[oklch(0.76_0.155_var(--h))] px-5 text-char">
        <LogoMark className="h-6" />
        <span className="font-groovy text-xl">Member card</span>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-4">
          <UserAvatar name={name} image={image} className="size-24 rounded-[1.2rem] border-[3px] border-outline after:hidden *:rounded-[1rem] [&_[data-slot=avatar-fallback]]:font-groovy [&_[data-slot=avatar-fallback]]:text-3xl" />
          <div className="min-w-0 flex-1">
            <p className={cn("line-clamp-2 font-groovy leading-tight break-words", name.length > 18 ? "text-xl" : "text-2xl")}>{name}</p>
            <p className="mt-1 text-[0.95rem] break-words text-dim">{email}</p>
            <p className="mt-2 inline-block rounded-full border-[2.5px] border-outline bg-pop px-3 py-0.5 text-sm font-semibold text-char capitalize">{role}</p>
          </div>
        </div>
        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}
