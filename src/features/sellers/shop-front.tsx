import { BadgeCheck, ExternalLink, Star } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PotPlant } from "@/components/art/about";
import { Keeper } from "@/components/art/creators";
import { ProductArt } from "@/components/art/objects";
import { Rosette } from "@/components/art/office";
import { SideStars, Stars } from "@/components/art/scenery";
import { Bricks, Glass, LittlePlant, Roofs, ShopCounter, ShopInside, Shutter, StreetLamp, Stripes } from "@/components/art/street";
import { Seen } from "@/components/shared/seen";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Portrait } from "@/features/products/maker";
import { photoOf } from "@/lib/avatars";
import { assetTypes } from "@/lib/catalog";
import { formatDate, plural } from "@/lib/format";
import type { Product, Store } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ShopKeys, Story } from "./shop-keys";

const linkNames = { website: "Website", x: "X", dribbble: "Dribbble", github: "GitHub" };

/** 128,340 doesn't fit on a small plate, 128K does. */
const short = (count: number) => (count < 10_000 ? count.toLocaleString("en") : new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(count));

/** A drawing of the product type in the colour of the product. */
const Good = ({ product, className }: { product: Product; className?: string }) => {
  const type = assetTypes.find(({ slug }) => slug === product.category.slug);
  return (
    <span className={cn("block", className)} style={{ filter: `hue-rotate(${Math.round(product.hue - (type?.hue ?? 0))}deg)` }}>
      <ProductArt kind={type?.object ?? "tiles"} line={4} className="size-full" />
    </span>
  );
};

/** The window: the shutter goes up, and behind it are the creator and what they sell. Point at something and it says its name. */
function ShopWindow({ store, look, goods }: { store: Store; look: number; goods: Product[] }) {
  return (
    <div className="rounded-[0.9rem] border-[3px] border-outline bg-[#e9b878] p-2 sm:rounded-[1.2rem] sm:p-3">
      <div className="group/window relative aspect-[640/400] overflow-hidden rounded-[0.5rem] border-[3px] border-outline sm:rounded-[0.7rem]">
        <ShopInside className="absolute inset-0 size-full" />
        <Keeper look={look} className="absolute bottom-[19%] left-[5%] w-[34%]">
          {photoOf(store.image) && <Portrait image={store.image} look={look} className="absolute inset-x-0 bottom-0 aspect-square" />}
        </Keeper>
        <ShopCounter open={store.productCount > 0} className="absolute inset-0 size-full" />
        {goods.length < 6 && <LittlePlant className="absolute bottom-[29.4%] left-[82.5%] w-[12%]" />}
        {goods.map((product, i) => (
          <Tooltip key={product.id}>
            <TooltipTrigger asChild>
              <Link
                href={`/products/${product.slug}`}
                aria-hidden
                tabIndex={-1}
                className="absolute w-[15.6%] origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] hover:-translate-y-[6%] hover:scale-112"
                style={{ left: `${47.6 + (i % 3) * 16.6}%`, bottom: i < 3 ? "60.4%" : "29.4%" } as CSSProperties}
              >
                <Good product={product} className="aspect-[220/190] w-full" />
              </Link>
            </TooltipTrigger>
            <TooltipContent>{product.name}</TooltipContent>
          </Tooltip>
        ))}
        <Glass className="absolute inset-0 size-full" />
        <Shutter className="absolute inset-0 size-full" />
      </div>
    </div>
  );
}

function Facts({ store }: { store: Store }) {
  const facts = [
    { label: store.productCount === 1 ? "product" : "products", value: short(store.productCount) },
    { label: store.totalSales === 1 ? "sale" : "sales", value: short(store.totalSales) },
    store.ratingCount
      ? { label: store.ratingCount === 1 ? "review" : "reviews", count: store.ratingCount, value: store.rating.toFixed(1), star: true, full: `${store.rating.toFixed(1)} of 5 stars from ${plural(store.ratingCount, "review")}` }
      : { label: "no reviews", value: "New" },
    { label: "joined", value: String(new Date(store.joinedAt).getFullYear()), full: formatDate(store.joinedAt) },
  ];
  return (
    <dl className="grid grid-cols-4 gap-1.5 text-center sm:gap-2.5">
      {facts.map(({ label, count, value, star, full }) => (
        <div key={label} className="flex flex-col-reverse justify-end rounded-[0.7rem] border-[2.5px] border-outline bg-[#fffaf0] px-0.5 pt-2 pb-2.5">
          <dt className="px-1 text-xs leading-tight sm:text-[0.8rem]">
            {count && `${short(count)} `}
            {label}
          </dt>
          <dd className="font-groovy text-[1.3rem] leading-tight sm:text-[1.6rem]">
            <span aria-hidden={Boolean(full)}>
              {value}
              {star && <Star aria-hidden className="ml-0.5 inline size-[0.8em] fill-[#ffc85c] align-[-0.02em]" />}
            </span>
            {full && <span className="sr-only">{full}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The top of a creator's page: their own shop, in their colour and with their name on the board. */
export function ShopFront({ store, look, goods }: { store: Store; look: number; goods: Product[] }) {
  const links = Object.entries(store.links).filter(([, url]) => url) as [keyof typeof linkNames, string][];
  return (
    <section className="night relative overflow-hidden bg-stage pt-8 sm:pt-10">
      <Stars className="hidden sm:block" />
      <SideStars />
      <div aria-hidden className="absolute inset-x-0 bottom-8 flex justify-center sm:bottom-12">
        <Roofs className="hidden w-[50.25rem] shrink-0 lg:block" />
        <Roofs className="hidden w-[50.25rem] shrink-0 lg:block" />
        <Roofs className="hidden w-[50.25rem] shrink-0 2xl:block" />
      </div>
      <Seen className="day relative mx-auto w-full max-w-[69rem] px-3 text-ink sm:px-6">
        <StreetLamp className="absolute bottom-0 left-full -ml-1 hidden w-30 xl:block" />
        <PotPlant className="absolute right-full bottom-0 -mr-2 hidden w-28 xl:block" />
        {/* The board */}
        <div className="relative">
          <span aria-hidden className="absolute inset-x-[7%] top-[55%] bottom-0 border-x-[3px] border-t-[3px] border-outline bg-stage sm:inset-x-[5%]" />
          <span aria-hidden className="absolute inset-x-[15%] top-4 bottom-0 border-x-[3px] border-t-[3px] border-outline bg-stage sm:top-6" />
          <Bricks className="absolute bottom-5 left-[7.5%] hidden w-20 lg:block" />
          <Bricks className="absolute top-12 right-[17%] hidden w-20 -scale-x-100 lg:block" />
          <div className="relative mx-auto w-fit max-w-[90%] pb-4 sm:pb-6">
            <div className="relative rounded-[1.3rem] border-[3px] border-outline bg-[oklch(0.42_0.13_var(--h))] px-8 py-5 sm:rounded-[1.6rem] sm:px-14 sm:py-6">
              <span aria-hidden className="absolute inset-1.5 rounded-[0.95rem] border-[5px] border-dotted border-[#ffc85c]/35 transition-colors delay-1000 duration-300 on:border-[#ffc85c] sm:inset-2 sm:rounded-[1.4rem] sm:border-[6px]" />
              <h1 className={cn("relative text-center font-groovy leading-[1.04] font-normal tracking-normal text-balance wrap-anywhere text-[#fff8ec]", store.name.length > 22 ? "text-[clamp(1.6rem,4.2vw,2.8rem)]" : "text-[clamp(1.9rem,5.4vw,3.5rem)]")}>{store.name}</h1>
            </div>
            {store.verified && (
              <span title="Identity checked by Martique" className="absolute -right-5 -bottom-1 z-10 w-16 rotate-6 sm:-right-11 sm:bottom-0 sm:w-26">
                <Rosette className="w-full" />
              </span>
            )}
          </div>
        </div>
        <div className="relative h-4 rounded-[0.35rem] border-[3px] border-outline bg-[#f1e4cc] sm:-mx-2 sm:h-5" />
        <div className="relative mx-1.5 border-x-[3px] border-outline bg-stage pb-6 sm:mx-2 sm:pb-8">
          <Stripes count={15} small={9} className="-mx-2 -mt-[3px] h-9 sm:-mx-3 sm:h-15" />
          <div className="relative grid items-center gap-x-10 gap-y-5 px-3 pt-5 sm:px-8 sm:pt-7 lg:grid-cols-[1.22fr_1fr]">
            <ShopWindow store={store} look={look} goods={goods} />
            <div className="grid min-w-0 gap-4 max-sm:px-1 sm:gap-5">
              {store.verified && (
                <p className="-mb-1 flex items-start gap-1.5 text-[0.9rem] font-semibold sm:-mb-2 sm:gap-2 sm:text-base">
                  <BadgeCheck aria-hidden className="size-5.5 shrink-0 sm:mt-px fill-[#cbdc5d]" />
                  Verified: we know who runs this shop
                </p>
              )}
              <Story text={store.description} more={store.bio && !store.description.includes(store.bio.trim()) ? store.bio : null} />
              <Facts store={store} />
              <ShopKeys store={{ name: store.name, slug: store.slug, contactEmail: store.contactEmail }} />
              {links.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {links.map(([name, url]) => (
                    <li key={name}>
                      <a href={url} target="_blank" rel="noreferrer nofollow" className="flex h-10 items-center gap-1.5 rounded-full border-[2.5px] border-outline bg-[#fffaf0]/60 px-4 text-sm font-semibold hover:bg-[#fffaf0]">
                        {linkNames[name] ?? name} <ExternalLink aria-hidden className="size-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
        <div className="relative h-4 border-[3px] border-b-0 border-outline bg-[#cbc2b3] sm:h-6" />
      </Seen>
      <div aria-hidden className="relative h-8 border-y-[3px] border-[#2e2c2f] bg-[#d3cabb] sm:h-12" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent 0 117px, rgb(46 44 47 / 0.3) 117px 120px)" }} />
    </section>
  );
}
