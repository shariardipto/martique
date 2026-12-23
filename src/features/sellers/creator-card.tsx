import { BadgeCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { UserAvatar } from "@/components/layout/user-menu";
import { huedStyle } from "@/features/products/product-card";
import { plural } from "@/lib/format";
import type { Store } from "@/lib/types";

export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span title="Identity checked by Martique" className={className}>
      <BadgeCheck className="size-5 fill-brand text-white" aria-hidden />
      <span className="sr-only">Verified seller</span>
    </span>
  );
}

/** A creator, with their best work fanned out behind the name. */
export function CreatorCard({ store }: { store: Store }) {
  const turn = ["-rotate-6 group-hover:-rotate-12 group-hover:-translate-x-3", "rotate-0 z-10 group-hover:-translate-y-2", "rotate-6 group-hover:rotate-12 group-hover:translate-x-3"];
  return (
    <article style={huedStyle(store.hue)} className="hued group relative flex h-full flex-col overflow-hidden rounded-xl border-2 border-outline bg-stage">
      <div className="flex h-44 items-end justify-center px-6 pt-8" aria-hidden>
        {store.thumbnails.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={240}
            height={180}
            className={`-mx-6 aspect-[4/3] w-36 rounded-md object-cover shadow-lg transition-transform duration-300 ${turn[index]}`}
          />
        ))}
      </div>
      <div className="flex flex-1 flex-col p-6 pt-7">
        <div className="flex items-center gap-3">
          <UserAvatar name={store.name} image={store.image} className="size-12 border-2 border-surface" />
          <div className="min-w-0">
            <h3 className="flex items-center gap-1.5 text-lg leading-tight font-bold">
              <Link href={`/sellers/${store.slug}`} className="truncate after:absolute after:inset-0">
                {store.name}
              </Link>
              {store.verified && <VerifiedBadge />}
            </h3>
            <p className="text-[0.95rem]">{plural(store.productCount, "product")}</p>
          </div>
        </div>
        <p className="mt-4 line-clamp-3 min-h-[3lh] text-[0.95rem]">{store.description}</p>
      </div>
    </article>
  );
}
