import Link from "next/link";
import { BubbleRing, CreatorFace } from "@/components/art/creators";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { VerifiedBadge } from "@/features/sellers/verified-badge";
import { publicApi, publicList } from "@/lib/api";
import { plural } from "@/lib/format";
import type { Store } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The creators on the home page keep the face they have there. Everybody else gets one from their name. */
export function lookFor(slug: string, featured: Store[]) {
  const place = featured.findIndex((store) => store.slug === slug);
  return place >= 0 ? place : [...slug].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
}

const findStore = (slug: string) =>
  publicApi<{ data: Store }>(`/sellers/${encodeURIComponent(slug)}`).then(
    ({ data }) => data,
    () => undefined,
  );

/** A creator in a bubble. Inside a `group`, the bubble rolls when somebody points at it. */
export function Portrait({ image, look, className }: { image?: string | null; look: number; className?: string }) {
  return (
    <span className={cn("relative block shrink-0", className)}>
      <Avatar className="roll absolute inset-[17%] size-[66%] overflow-hidden [--roll:10deg]">
        {image && <AvatarImage src={image} alt="" className="object-cover" />}
        <AvatarFallback>
          <CreatorFace look={look} className="size-full" />
        </AvatarFallback>
      </Avatar>
      <BubbleRing look={look} className="roll [--roll:-20deg]" />
    </span>
  );
}

const panel = "night sticker relative rounded-[1.6rem] bg-stage";
export const MakerWaiting = () => <div aria-hidden className={`${panel} h-64 sm:h-56`} />;

/** Who made it. Point at the card and the bubble rolls. */
export async function Maker({ seller }: { seller: { name: string; slug: string } }) {
  const [store, featured] = await Promise.all([findStore(seller.slug), publicList<Store>("/sellers/featured")]);
  const look = lookFor(seller.slug, featured);
  const facts = store && [plural(store.productCount, "product"), plural(store.totalSales, "sale"), ...(store.ratingCount ? [`${store.rating.toFixed(1)} of 5 stars`] : [])];
  return (
    <div className={`group ${panel} flex flex-col items-center gap-x-7 gap-y-3 px-6 pt-4 pb-7 max-sm:text-center sm:flex-row sm:py-6 sm:pr-8`}>
      <Portrait image={store?.image} look={look} className="-mt-14 size-40 sm:my-0 sm:-ml-2 sm:size-48 lg:max-xl:size-36" />
      <div>
        <p className="font-medium text-dim">Made by</p>
        <h2 className="font-groovy text-[1.9rem] leading-tight tracking-normal">
          {seller.name}
          {store?.verified && <VerifiedBadge className="ml-2 inline-flex align-[-0.05em] [&_svg]:size-6 [&_svg]:text-char" />}
        </h2>
        {store && <p className="mt-2 line-clamp-5 sm:line-clamp-3">{store.description}</p>}
        {facts && <p className="mt-2 font-semibold">{facts.join(", ")}</p>}
        <Button asChild variant="outline" className="mt-4">
          <Link href={`/sellers/${seller.slug}`}>Visit the shop</Link>
        </Button>
      </div>
    </div>
  );
}
