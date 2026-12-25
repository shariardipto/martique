"use client";

import { LogOut, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { menus } from "@/features/dashboard/menu";
import type { Role } from "@/lib/auth/server";
import { dashboardOf, useLogout, useUser } from "@/lib/auth/use-user";
import { isAvatar } from "@/lib/avatars";
import { cn } from "@/lib/utils";

export const initialsOf = (name: string) => name.split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");

export function UserAvatar({ name, image, className }: { name: string; image?: string | null; className?: string }) {
  return (
    <Avatar className={cn("size-10", className)}>
      {isAvatar(image) ? (
        <Image src={image!} alt="" width={168} height={168} className="size-full rounded-full" />
      ) : (
        <>
          {image && <AvatarImage src={image} alt="" className="object-cover" />}
          <AvatarFallback className="bg-pop font-semibold text-char">{initialsOf(name)}</AvatarFallback>
        </>
      )}
    </Avatar>
  );
}

export const roleNames: Record<Role, string> = { buyer: "Buyer", seller: "Seller", admin: "Admin" };

const row = "h-10.5 cursor-pointer gap-3 rounded-[0.7rem] border-[2.5px] border-transparent px-2.5 text-base font-medium focus:border-outline focus:bg-[#ffc85c] focus:text-char [&_svg:not([class*='size-'])]:size-5";

/** The avatar, with the dashboard pages used most under it. `drop`: how far under it, asked when it opens. */
export function UserMenu({ drop }: { drop?: () => number }) {
  const [under, setUnder] = useState(14);
  const { user } = useUser();
  const logout = useLogout();
  if (!user) return null;
  return (
    <DropdownMenu onOpenChange={(open) => open && drop && setUnder(drop())}>
      <DropdownMenuTrigger className="group/me block rounded-full outline-none" aria-label="Your account">
        <UserAvatar
          name={user.name}
          image={user.image}
          className="size-11 border-[2.5px] border-[var(--edge,var(--outline))] shadow-[var(--rest,-4px_4px_0_var(--outline))] transition-[translate,box-shadow] duration-150 group-hover/me:translate-x-0.5 group-hover/me:-translate-y-0.5 group-hover/me:shadow-[var(--rise,-6px_6px_0_var(--outline))] group-focus-visible/me:shadow-[0_0_0_3px_var(--pop)] group-data-[state=open]/me:-translate-x-0.5 group-data-[state=open]/me:translate-y-0.5 group-data-[state=open]/me:shadow-[0_0_0_3px_var(--pop)]"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={under}
        collisionPadding={12}
        className="sticker w-66 rounded-[1.3rem] bg-[#fffaf0] p-2 ring-0 data-[state=open]:animate-[drop-in_180ms_ease-out]"
      >
        <DropdownMenuLabel className="flex items-center gap-3 px-2 pt-1.5 pb-2.5 font-normal">
          <UserAvatar name={user.name} image={user.image} className="size-11" />
          <span className="min-w-0">
            <span className="block truncate text-base leading-tight font-bold">{user.name}</span>
            <span className="block text-sm text-dim">{roleNames[user.role]}</span>
          </span>
        </DropdownMenuLabel>
        {menus[user.role]
          .flatMap(({ items }) => items)
          .filter(({ tab }) => tab)
          .map(({ href, label, icon: Icon }) => (
            <DropdownMenuItem key={href} asChild className={row}>
              <Link href={href}>
                <Icon /> {href === dashboardOf(user.role) ? "Dashboard" : label}
              </Link>
            </DropdownMenuItem>
          ))}
        <DropdownMenuItem asChild className={row}>
          <Link href={`${dashboardOf(user.role)}/profile`}>
            <UserRound /> Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="mx-2 my-1.5 h-0.5 rounded-full bg-char/12" />
        <DropdownMenuItem onSelect={logout} className={row}>
          <LogOut /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
