import Link from "next/link";
import { BubbleRing, CreatorFace } from "@/components/art/creators";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { VerifiedBadge } from "@/features/sellers/verified-badge";
import { publicApi, publicList } from "@/lib/api";
import { plural } from "@/lib/format";
import type { Store } from "@/lib/types";

/** The creators on the home page keep the face they have there. Everybody else gets one from their name. */
async function find(slug: string): Promise<{ store?: Store; look: number }> {
  const featured = await publicList<Store>("/sellers/featured");
  const place = featured.findIndex((store) => store.slug === slug);
  if (place >= 0) return { store: featured[place], look: place };
  const look = [...slug].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  const store = await publicApi<{ data: Store }>(`/sellers/${encodeURIComponent(slug)}`).then(
    ({ data }) => data,
    () => undefined,
  );
  return { store, look };
}

const panel = "night sticker relative rounded-[1.6rem] bg-stage";
export const MakerWaiting = () => <div aria-hidden className={`${panel} h-64 sm:h-56`} />;

/** Who made it. Point at the card and the bubble rolls. */
export async function Maker({ seller }: { seller: { name: string; slug: string } }) {
  const { store, look } = await find(seller.slug);
  const facts = store && [plural(store.productCount, "product"), plural(store.totalSales, "sale"), ...(store.ratingCount ? [`${store.rating.toFixed(1)} of 5 stars`] : [])];
  return (
    <div className={`group ${panel} flex flex-col items-center gap-x-7 gap-y-3 px-6 pt-4 pb-7 max-sm:text-center sm:flex-row sm:py-6 sm:pr-8`}>
      <div className="relative -mt-14 size-40 shrink-0 sm:my-0 sm:-ml-2 sm:size-48 lg:max-xl:size-36">
        <Avatar className="roll absolute inset-[17%] size-[66%] overflow-hidden [--roll:10deg]">
          {store?.image && <AvatarImage src={store.image} alt="" className="object-cover" />}
          <AvatarFallback>
            <CreatorFace look={look} className="size-full" />
          </AvatarFallback>
        </Avatar>
        <BubbleRing look={look} className="roll [--roll:-20deg]" />
      </div>
      <div>
        <p className="font-medium text-dim">Made by</p>
        <h2 className="font-groovy text-[1.9rem] leading-tight tracking-normal">
          {seller.name}
          {store?.verified && <VerifiedBadge className="ml-2 inline-flex align-[-0.05em] [&_svg]:size-6 [&_svg]:text-char" />}
        </h2>
        {store && <p className="mt-2 line-clamp-3">{store.description}</p>}
        {facts && <p className="mt-2 font-semibold">{facts.join(", ")}</p>}
        <Button asChild variant="outline" className="mt-4">
          <Link href={`/sellers/${seller.slug}`}>Visit the shop</Link>
        </Button>
      </div>
    </div>
  );
}
