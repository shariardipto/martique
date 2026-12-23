import { ArrowDownToLine, ArrowRight, Check, Columns3, History, LockKeyhole, MessageCircle, RefreshCw, Search, SlidersHorizontal, Star, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FileScene, FindScene, PayScene } from "@/components/art/hills";
import { INK, SAND } from "@/components/art/kit";
import { Ribbon } from "@/components/art/ribbon";
import { Glow } from "@/components/art/people";
import { BubblePipe, BubbleRing, CreatorFace, PeekPipe } from "@/components/art/creators";
import { Bubbles, Chest, Edge, Fish, Shells, SideStars, Stars, Submarine, Weed } from "@/components/art/scenery";
import { LayeredTitle } from "@/components/art/title";
import { UserAvatar } from "@/components/layout/user-menu";
import { formatMoney, Price } from "@/components/shared/price";
import { Rating, Stars as RatingStars } from "@/components/shared/rating";
import { Reveal } from "@/components/shared/reveal";
import { container, SectionHeading } from "@/components/shared/section";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Finder } from "@/features/finder/finder";
import { huedStyle, ProductGrid } from "@/features/products/product-card";
import { VerifiedBadge } from "@/features/sellers/verified-badge";
import { plural } from "@/lib/format";
import type { Category, Product, Review, Store } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Train } from "./train";

/*
 * The home page is one long trip: sky, factory, space, three hills, a bridge, the sea, the beach and the sky again.
 * Every scene ends in an <Edge /> with the colour of the next one.
 */

const NIGHT = "oklch(0.297 0.004 45)";
const VIOLET = "#a19ed8";
const PINK = "#eca3bd";
const ORANGE = "#ffa679";
const SEA = "#47718d";

export const MoreLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Button asChild variant="outline" size="lg">
    <Link href={href}>
      {children} <ArrowRight aria-hidden />
    </Link>
  </Button>
);

/* ---------- The factory ---------- */

export function Featured({ products }: { products: Product[] }) {
  return (
    <section className="day relative overflow-x-clip bg-paper pt-8 pb-16 lg:pt-0">
      <Reveal className={cn(container, "relative")}>
        {/* The factory of the hero runs down on both sides of this title, so it grows with the window too. */}
        <SectionHeading
          title="Featured products"
          text={products.length ? "The highest rated work, fresh off the belt." : "The first products are on their way. Come back soon!"}
          action={<MoreLink href="/explore">See all products</MoreLink>}
          className="lg:mb-0 lg:min-h-[28.5vw] lg:max-w-none lg:justify-center lg:[&_h2]:text-[5.4vw]"
        />
        <ProductGrid products={products} belts />
      </Reveal>
    </section>
  );
}

/* ---------- Space ---------- */

const firstSentence = (text: string) => text.match(/^[^]+?[.!?](?=\s|$)/)?.[0] ?? text;

export function Creators({ stores }: { stores: Store[] }) {
  if (!stores.length) return null;
  return (
    <section className="night relative overflow-x-clip bg-stage pt-10 pb-20 sm:pb-28">
      <div className="lg:hidden">
        <SideStars />
      </div>
      <BubblePipe className="absolute top-[13vw] left-0 hidden w-[13.9vw] lg:block" />
      <PeekPipe className="absolute top-[9vw] right-0 hidden w-[16vw] lg:block" />
      <Reveal className="relative px-3 sm:px-8 lg:mx-auto lg:w-[74vw] lg:px-0">
        <SectionHeading title="Featured creators" text="Every shop is run by the person who makes the work." />
        <ul className="flex flex-wrap justify-center gap-y-14">
          {stores.map((store, index) => (
            <li key={store.slug} className="group relative w-1/2 px-2 text-center lg:w-1/4">
              {/* The bubble rolls one way, the face in it the other. */}
              <div className="relative mx-auto aspect-square w-full max-w-68 lg:w-[17vw] lg:max-w-none">
                <Avatar className="roll absolute inset-[17%] size-[66%] overflow-hidden [--roll:10deg]">
                  {store.image && <AvatarImage src={store.image} alt="" className="object-cover" />}
                  <AvatarFallback>
                    <CreatorFace look={index} className="size-full" />
                  </AvatarFallback>
                </Avatar>
                <BubbleRing look={index} className="roll [--roll:-20deg]" />
              </div>
              <h3 className="mt-5 text-[1.05rem] leading-tight font-medium text-balance sm:text-xl lg:text-[clamp(1.05rem,1.5vw,2rem)]">
                <Link href={`/sellers/${store.slug}`} className="after:absolute after:inset-0">
                  {store.name}
                </Link>
                {store.verified && <VerifiedBadge className="ml-1.5 inline-flex align-[-0.15em]" />}
              </h3>
              <p className="mx-auto mt-2 line-clamp-4 max-w-64 font-medium text-dim max-sm:hidden">{firstSentence(store.description)}</p>
              <p className="mt-2 text-sm text-dim">{plural(store.productCount, "product")}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function AskMartique() {
  return (
    <section className="night relative overflow-x-clip bg-stage pb-16 sm:pb-24">
      <SideStars />
      <Reveal className={cn(container, "relative max-w-6xl")}>
        <Finder>
          <h2 className="text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.03] font-bold tracking-[-0.035em] text-balance">Not sure what it&apos;s called? Ask Tube.</h2>
          <p className="mt-4 max-w-xl text-lg font-medium">Our AI assistant reads your request and picks products that are really in the shop, with a reason for each one.</p>
        </Finder>
      </Reveal>
    </section>
  );
}

/* ---------- Three hills ---------- */

/** Phones see a part of each scene: `at` is its middle, and `wide` how much wider the whole drawing is. `pipe` is the side where a pipe comes in from the scene above. */
const steps = [
  {
    title: "Find it",
    color: VIOLET,
    Scene: FindScene,
    at: "64.2%",
    wide: 2.3,
    rows: [
      [<Search key="i" />, "Search", "by name, creator or software"],
      [<SlidersHorizontal key="i" />, "Filter", "by price, rating and file type"],
      [<MessageCircle key="i" />, "Ask", "our assistant, in your own words"],
      [<Columns3 key="i" />, "Compare", "up to three products side by side"],
    ],
  },
  {
    title: "Pay once",
    color: PINK,
    Scene: PayScene,
    at: "50%",
    wide: 2.3,
    pipe: "left-[1.944%]",
    rows: [
      ["৳", "In Bangladesh", "pay in taka, through SSLCommerz"],
      ["$", "Everywhere else", "pay in dollars, through Stripe"],
      [<Tag key="i" />, "No extras", "you pay the price you see"],
      [<LockKeyhole key="i" />, "Private", "we never see your card number"],
    ],
  },
  {
    title: "Download it",
    color: ORANGE,
    Scene: FileScene,
    at: "53.3%",
    wide: 2.02,
    pipe: "left-[98.056%]",
    rows: [
      [<ArrowDownToLine key="i" />, "Right away", "the moment your payment clears"],
      [<History key="i" />, "Again later", "every file stays in your account"],
      [<RefreshCw key="i" />, "Updated", "you get every new version"],
      [<Star key="i" />, "Rate it", "and help the next buyer choose"],
    ],
  },
];

/** One trip over three hills. The product Fold finds on the first one goes through the pipes to the last one. */
export function HowItWorks() {
  return steps.map(({ title, color, Scene, at, wide, pipe, rows }, index) => (
    <section key={title} style={{ background: color }} className="day relative overflow-x-clip">
      {index === 0 && (
        <div style={{ background: `linear-gradient(${NIGHT} 75%, ${color} 0)` }}>
          <Edge under={color} className="-mb-px" />
        </div>
      )}
      <div className="relative">
        {pipe && <span aria-hidden className={cn("absolute -top-px -bottom-[1.7vw] z-[1] hidden w-[1.806vw] -translate-x-1/2 bg-[linear-gradient(90deg,var(--char)_11.5%,#fff8ec_0_88.5%,var(--char)_0)] lg:block", pipe)} />}
        <Reveal className={cn(container, "relative z-10 pt-8 sm:pt-10 lg:px-13")}>
          {index === 0 && <SectionHeading title="How it works" text="From idea to file in about three minutes." />}
          <div className="grid gap-x-12 gap-y-7 xl:grid-cols-[5fr_8fr]">
            <div className="relative self-start pb-6 sm:pb-8">
              <span aria-hidden className="block text-[7.5rem] leading-[0.82] font-bold tracking-[-0.06em] text-[#fff8ec] sm:text-[12rem]">
                0{index + 1}
              </span>
              <h3 className="absolute bottom-0 left-12 text-[2.5rem] leading-none font-bold tracking-[-0.035em] whitespace-nowrap sm:left-22 sm:text-[4.2rem] xl:text-[3.8rem] 2xl:text-[4.2rem]">{title}</h3>
            </div>
            <ul className="grid content-start gap-x-10 sm:grid-cols-2 xl:pt-3">
              {rows.map(([icon, term, text]) => (
                <li key={String(term)} className="flex items-center gap-4 border-b-2 border-dashed border-char/35 py-3.5">
                  <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-char bg-[#fff8ec] text-xl font-bold [&_svg]:size-5 [&_svg]:stroke-[2.6]">
                    {icon}
                  </span>
                  <p className="leading-snug">
                    <b className="block text-lg">{term}</b>
                    <span className="font-medium">{text}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
      <Scene
        style={{ "--at": at, "--phone": wide } as React.CSSProperties}
        className="relative mt-4 -mb-px ml-[calc(50%-var(--at)*var(--wide))] block h-auto w-[calc(100%*var(--wide))] max-w-none [--wide:var(--phone)] sm:[--wide:1.6] lg:mt-[1.6vw] lg:ml-0 lg:[--wide:1]"
      />
    </section>
  ));
}

/* ---------- The bridge ---------- */

export function Shelves({ categories }: { categories: Category[] }) {
  return (
    <section className="day relative overflow-x-clip bg-paper pt-10 sm:pt-14">
      <Reveal className={cn(container, "relative z-10")}>
        <SectionHeading title="Pick your wagon" text="All aboard! Each wagon carries one kind of digital goods." className="mb-0 sm:mb-0" />
      </Reveal>
      <Train categories={categories} />
    </section>
  );
}

/* ---------- The sea ---------- */

/** The twisted end of a candy wrapper. */
const Twist = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 44 80" aria-hidden style={{ fill: "oklch(0.8 0.145 var(--h))" }} stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" className={cn("absolute top-1/2 h-[76%] -translate-y-1/2", flip ? "-right-8 -scale-x-100 sm:-right-10" : "-left-8 sm:-left-10")}>
    <path d="M44 28L6 4q-6 10 2 16-8 6-3 13-7 7 0 14-5 7 3 13-8 6-2 16L44 52z" />
    <path d="M40 34L18 22M40 40H16M40 46L18 58" strokeWidth={2.4} />
  </svg>
);

/** Ranked by real sales. */
export function Trending({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#86adc6] via-[#5a86a3] to-(--sea) text-[#fff8ec]" style={{ "--sea": SEA } as React.CSSProperties}>
      <svg viewBox="0 0 1440 260" aria-hidden fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" className="absolute top-4 left-1/2 w-[90rem] -translate-x-1/2">
        <path d="M120 60q14 12 28 0t28 0 28 0M330 44q14 12 28 0t28 0M1010 34q14 12 28 0t28 0 28 0M1310 70q14 12 28 0t28 0M700 24q14 12 28 0t28 0" />
      </svg>
      <Submarine className="absolute top-[7%] right-[3%] hidden w-64 motion-safe:animate-[bob_7s_ease-in-out_infinite] xl:block" />
      <Fish className="absolute top-[13%] left-[7%] hidden w-30 motion-safe:animate-[bob_5s_ease-in-out_infinite] lg:block" />
      <Fish tone="violet" className="absolute top-[24%] left-[14%] hidden w-22 motion-safe:animate-[bob_6s_-2s_ease-in-out_infinite] lg:block" />
      <Fish tone="pink" className="absolute right-[2%] bottom-[25%] hidden w-24 -scale-x-100 xl:block" />
      <Bubbles className="absolute top-[34%] right-[2%] w-20" />
      <Bubbles className="absolute bottom-[24%] left-[2%] w-20" />
      <Reveal className={cn(container, "relative pt-24 sm:pt-32")}>
        <SectionHeading title="Trending products" text="Ranked by how many people bought them." action={<MoreLink href="/explore?sort=popular">See best sellers</MoreLink>} />
        <ol className="mx-auto grid max-w-6xl gap-x-28 gap-y-7 px-7 sm:px-10 lg:grid-cols-2">
          {products.map((product, index) => (
            <li key={product.id} style={huedStyle(product.hue)} className="hued group relative transition-transform duration-300 hover:-translate-y-1 hover:-rotate-1">
              <Twist />
              <Twist flip />
              <div className="relative flex items-center gap-2.5 rounded-[1.6rem] border-[3px] border-char bg-linear-to-br from-[oklch(0.88_0.1_var(--h))] to-[oklch(0.76_0.155_var(--h))] py-3 pr-3 pl-2 sm:gap-4 sm:pr-5 sm:pl-3">
                <svg viewBox="0 0 60 24" aria-hidden className="absolute top-2 right-5 hidden w-10 sm:block" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round">
                  <path d="M6 6h22q20 0 24 12" />
                </svg>
                <span aria-hidden className="w-8 shrink-0 text-center font-groovy text-3xl sm:w-13 sm:text-5xl">
                  {index + 1}
                </span>
                <Image src={product.thumbnail} alt="" width={160} height={120} className="aspect-[4/3] w-20 shrink-0 rounded-xl border-[3px] border-char object-cover sm:w-26" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold sm:text-xl">
                    <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
                      {product.name}
                    </Link>
                  </h3>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 font-medium">
                    <Price price={product.price} />
                    <Rating {...product.rating} />
                    <span className="text-sm">{product.totalSales} sold</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
      <div className="relative mt-20 sm:mt-28">
        <Weed className="absolute -bottom-4 left-[1%] w-28 sm:w-44" />
        <Weed className="absolute -bottom-6 right-[3%] w-24 -scale-x-100 sm:w-36" />
        <Edge under={SAND} className="-mb-px" />
        <Chest className="absolute right-[14%] bottom-4 w-32 sm:w-52" />
      </div>
    </section>
  );
}

/* ---------- The beach ---------- */

export function Recent({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="day relative overflow-x-clip bg-paper pt-6 pb-16 sm:pb-24">
      <Shells className="absolute -top-16 left-[5%] hidden w-56 md:block" />
      <Reveal className={cn(container, "relative pt-10")}>
        <SectionHeading title="Recently added" text="Just washed ashore: the newest products in the shop." action={<MoreLink href="/explore?sort=newest">See what&apos;s new</MoreLink>} />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {products.map((product, index) => (
            <li key={product.id} style={huedStyle(product.hue)} className={cn("hued group relative transition-transform duration-300 hover:rotate-0", index % 2 ? "sm:rotate-2" : "sm:-rotate-2")}>
              <div className="sticker rounded-lg bg-surface p-2.5 pb-4 sm:p-3.5 sm:pb-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-[3px] border-char bg-stage">
                  <Image src={product.thumbnail} alt="" fill sizes="(min-width: 1024px) 300px, 46vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <p className="mt-3.5 truncate text-sm text-dim">{product.category.name}</p>
                <h3 className="truncate font-bold sm:text-lg">
                  <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
                    {product.name}
                  </Link>
                </h3>
                <Price price={product.price} />
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

const panel = "sticker flex h-full flex-col rounded-2xl bg-surface p-6 sm:p-7";

/** Each promise is shown with a small piece of the real thing instead of an icon. */
export function WhyMartique({ sample }: { sample?: Product }) {
  return (
    <section className="day relative overflow-x-clip bg-paper pb-10 sm:pb-14">
      <Reveal className={cn(container, "relative")}>
        <SectionHeading title="Why choose Martique" text="Four promises, and what each one looks like." />
        <ul className="grid gap-6 md:grid-cols-2">
          <li className={panel}>
            <div className="mb-6 flex items-center gap-3 rounded-xl border-[3px] border-char bg-[#cbdc5d] p-4">
              <LockKeyhole className="size-6 shrink-0" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">Payment confirmed</p>
                <p className="truncate text-sm">Checked with the payment company</p>
              </div>
              <Check className="size-7 rounded-full bg-char p-1.5 text-white" aria-hidden />
            </div>
            <h3 className="mt-auto text-2xl font-bold">Secure purchases</h3>
            <p className="mt-2 text-dim">
              You pay on Stripe or SSLCommerz. We never see your card, and an order only counts after the payment company confirms it.
            </p>
          </li>
          <li className={panel}>
            <div className="mb-6 flex items-center gap-3 rounded-xl border-[3px] border-char p-4" style={{ background: VIOLET }}>
              <span className="grid h-11 w-9 shrink-0 place-items-center rounded-sm border-2 border-char bg-cream text-[0.65rem] font-bold">{sample?.fileType ?? "ZIP"}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{sample?.name ?? "Your file"}</p>
                <p className="text-sm">Ready now, and again next year</p>
              </div>
              <ArrowDownToLine className="size-6" aria-hidden />
            </div>
            <h3 className="mt-auto text-2xl font-bold">Instant downloads</h3>
            <p className="mt-2 text-dim">
              Files unlock the second a payment is confirmed. They stay in your purchases, including every update the creator makes.
            </p>
          </li>
          <li className={panel}>
            <div className="mb-6 rounded-xl border-[3px] border-char p-4" style={{ background: ORANGE }}>
              <div className="flex h-9 overflow-hidden rounded-full border-2 border-char text-sm font-semibold">
                <span className="flex flex-[9] items-center bg-cream px-3">90% to the creator</span>
                <span className="grid flex-1 place-items-center border-l-2 border-char bg-char text-white">10%</span>
              </div>
              <p className="mt-2.5 text-sm">
                <span className="in-bdt">From a {formatMoney(200000, "BDT")} sale, {formatMoney(180000, "BDT")} goes to the seller</span>
                <span className="in-usd">From a {formatMoney(2000, "USD")} sale, {formatMoney(1800, "USD")} goes to the seller</span>
              </p>
            </div>
            <h3 className="mt-auto text-2xl font-bold">Tools creators like using</h3>
            <p className="mt-2 text-dim">Upload, price and update products from one dashboard. Sales, commission and earnings are listed for every order.</p>
          </li>
          <li className={panel}>
            <dl className="mb-6 grid grid-cols-3 gap-3 rounded-xl border-[3px] border-char p-4 text-sm" style={{ background: PINK }}>
              <div>
                <dt>File</dt>
                <dd className="text-lg font-bold">{sample?.fileType ?? "ZIP"}</dd>
              </div>
              <div>
                <dt>Sold</dt>
                <dd className="text-lg font-bold">{sample?.totalSales ?? 0}</dd>
              </div>
              <div>
                <dt>Rating</dt>
                <dd className="text-lg font-bold">{sample?.rating.count ? sample.rating.average.toFixed(1) : "None yet"}</dd>
              </div>
            </dl>
            <h3 className="mt-auto text-2xl font-bold">Clear product information</h3>
            <p className="mt-2 text-dim">File type, size, last update and real sales are on every page. Only people who bought a product can review it.</p>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}

/* ---------- The sky again ---------- */

export function CustomerReviews({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;
  return (
    <section className="night relative overflow-x-clip bg-stage pt-10 pb-20 sm:pb-28">
      <SideStars />
      <Reveal className={cn(container, "relative")}>
        <SectionHeading title="What buyers say" text="Only people who bought a product can review it." />
        <ul className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id} className="day flex flex-col">
              <div className="relative flex-1 rounded-3xl bg-surface p-6 sm:p-7">
                <RatingStars value={review.rating} />
                <blockquote className="mt-3 text-lg font-medium text-pretty">{review.comment}</blockquote>
                <svg viewBox="0 0 40 30" aria-hidden className="absolute top-[calc(100%-2px)] left-8 w-9 fill-surface">
                  <path d="M0 0h40Q22 8 8 30 12 12 0 0z" />
                </svg>
              </div>
              <div className="night mt-8 flex items-center gap-3 pl-3">
                <UserAvatar name={review.buyer.name} image={review.buyer.image} className="size-11" />
                <div className="min-w-0">
                  <p className="font-semibold">{review.buyer.name}</p>
                  <p className="truncate text-sm text-dim">
                    bought{" "}
                    <Link href={`/products/${review.product.slug}`} className="text-ink underline underline-offset-4">
                      {review.product.name}
                    </Link>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function SellBand() {
  return (
    <section className="night relative overflow-hidden bg-stage pt-6 pb-24 sm:pb-32">
      <Stars className="-scale-x-100" />
      <svg viewBox="0 0 1440 760" aria-hidden fill="none" stroke={INK} strokeWidth={3} preserveAspectRatio="xMidYMax meet" className="pointer-events-none absolute bottom-0 left-1/2 hidden w-full min-w-[80rem] -translate-x-1/2 md:block">
        <Ribbon id="end-a" width={24} shade={[0, 200, 500, 560]} fade={[330, 0, 520, 0]} track={[[-200, 226], [268, 226, 118], [-92, 622, 100], [250, 622, 190], [400, 560, 190], [560, 606]]} />
        <Ribbon id="end-b" flip width={24} shade={[1440, 200, 940, 560]} fade={[1110, 0, 920, 0]} track={[[1640, 226], [1172, 226, 118], [1532, 622, 100], [1190, 622, 190], [1040, 560, 190], [880, 606]]} />
      </svg>
      <Glow className="absolute top-14 left-[13%] hidden w-40 xl:block" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        <LayeredTitle as="h2" top="Open Up" bottom="your own little shop" size={[230, 84]} className="w-full max-w-[44rem]" />
        <p className="mt-10 max-w-md text-lg font-medium">That template you reuse, the patterns in your drafts, the script everybody asks for. Set a price, and keep 90% of every sale.</p>
        <Button asChild variant="outline" className="mt-9 h-18 px-11 text-2xl">
          <Link href="/become-a-seller">Become a seller</Link>
        </Button>
      </div>
    </section>
  );
}

/** Paper above, sky below, and the other way round. */
export const ToNight = () => (
  <div className="bg-[#f6ebd8]">
    <Edge under={NIGHT} shape="drop" className="-mb-px" />
  </div>
);
