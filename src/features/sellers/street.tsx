import { Plus } from "lucide-react";
import Link from "next/link";
import { AvatarArt } from "@/components/art/avatars";
import { Stripes } from "@/components/art/street";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { huedStyle } from "@/features/products/product-card";
import { photoOf } from "@/lib/avatars";
import { plural } from "@/lib/format";
import type { Store } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The roofs of the small shops differ, so a row never seems copied. */
const roofs = ["rounded-t-[4rem] sm:rounded-t-[6rem]", "rounded-t-[0.5rem]", "rounded-t-[1.6rem_3rem]"];

const front = "group relative flex h-full flex-col justify-end outline-none";
const wall = "relative flex flex-1 flex-col border-[3px] border-outline px-3 pt-6 pb-4 sm:px-5 sm:pt-9 sm:pb-6 group-focus-visible:outline-3 group-focus-visible:outline-offset-4 group-focus-visible:outline-brand";

/** The pavement goes under every row: two shops on phones, all of them on computers. */
const pavement =
  "relative max-lg:odd:after:block lg:first:after:block after:pointer-events-none after:absolute after:top-full after:left-[-100vw] after:hidden after:h-8 after:w-[300vw] after:border-y-[3px] after:border-[#2e2c2f] after:bg-[repeating-linear-gradient(90deg,#d3cabb_0_117px,#a29b90_117px_120px)] lg:after:h-12";

/** The shops next door, and a free place for a new one. */
export function Street({ stores, lookOf }: { stores: Store[]; lookOf: (store: Store) => number }) {
  return (
    <ul className={cn("grid grid-cols-2 items-end gap-x-3 gap-y-18 pb-8 sm:gap-x-6 lg:pb-12", stores.length > 2 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
      {stores.map((store, i) => (
        <li key={store.slug} style={huedStyle(store.hue)} className={cn("hued h-full", pavement)}>
          <Link href={`/sellers/${store.slug}`} className={front}>
            <span className={cn(wall, "bg-stage", roofs[i % roofs.length])}>
              <span className="flex min-h-[3.4rem] items-center justify-center rounded-[0.7rem] border-[3px] border-outline bg-[oklch(0.42_0.13_var(--h))] px-2 py-1.5 text-center font-groovy text-[1.05rem] leading-[1.1] text-[#fff8ec] sm:min-h-18 sm:rounded-[0.9rem] sm:text-2xl">
                <span className={cn("line-clamp-3 wrap-anywhere", store.name.length > 20 && "text-[0.8em]")}>{store.name}</span>
              </span>
              <Stripes count={7} className="-mx-1.5 mt-3 h-7 sm:-mx-2.5 sm:mt-4 sm:h-10" />
              <span className="relative -mt-2 block aspect-[6/5] overflow-hidden border-[3px] border-outline bg-[#ffdc92] sm:-mt-3">
                <Avatar className="absolute bottom-0 left-1/2 size-[94%] -translate-x-1/2 translate-y-[12%] rounded-none transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:translate-y-0 after:hidden">
                  {photoOf(store.image) && <AvatarImage src={store.image!} alt="" className="rounded-t-full border-[3px] border-b-0 border-outline object-cover" />}
                  <AvatarFallback className="rounded-none bg-transparent">
                    <AvatarArt index={lookOf(store)} bare className="size-full" />
                  </AvatarFallback>
                </Avatar>
              </span>
              <span className="mt-3 text-center text-sm leading-tight font-semibold sm:text-base">
                {plural(store.productCount, "product")}
                {store.ratingCount > 0 && <span className="block font-normal">{store.rating.toFixed(1)} of 5 stars</span>}
              </span>
            </span>
          </Link>
        </li>
      ))}
      <li className={cn("h-full", pavement, stores.length % 2 === 0 && "max-lg:col-span-2")}>
        <Link href="/become-a-seller" className={front}>
          <span className={cn(wall, "items-center justify-center rounded-t-[0.5rem] border-dashed bg-[#fffaf0]/60 text-center transition-colors group-hover:bg-[#ffefc4]")}>
            <span className="grid size-14 place-items-center rounded-full border-[3px] border-outline bg-[#ffc85c] transition-transform duration-300 group-hover:rotate-90 sm:size-18">
              <Plus aria-hidden className="size-7 sm:size-9" strokeWidth={2.6} />
            </span>
            <span className="mt-4 font-groovy text-xl leading-tight sm:text-[1.7rem]">Room for your shop</span>
            <span className="mt-2 text-sm leading-snug sm:text-base">Sell what you make on this street.</span>
          </span>
        </Link>
      </li>
    </ul>
  );
}
