"use client";

import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Role } from "@/lib/auth/server";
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
