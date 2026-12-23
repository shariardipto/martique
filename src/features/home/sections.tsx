import { ArrowDownToLine, ArrowRight, Check, LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { UserAvatar } from "@/components/layout/user-menu";
import { formatMoney, Price } from "@/components/shared/price";
import { Rating, Stars } from "@/components/shared/rating";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Finder } from "@/features/finder/finder";
import { huedStyle, ProductGrid } from "@/features/products/product-card";
import { CreatorCard } from "@/features/sellers/creator-card";
import { plural } from "@/lib/format";
import { Story } from "./story";
import type { Product, Review, Store } from "@/lib/types";

export const MoreLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="group inline-flex items-center gap-2 font-semibold underline underline-offset-4">
    {children} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
  </Link>
);

export function Featured({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <Section
      className="pt-0 sm:pt-0"
      title="Featured products"
      text="The highest rated work on Martique right now."
      action={<MoreLink href="/explore">See all products</MoreLink>}
    >
      <ProductGrid products={products} />
    </Section>
  );
}

/** Ranked by real sales. The bar shows how each one compares with the first. */
export function Trending({ products }: { products: Product[] }) {
  if (!products.length) return null;
  const most = products[0]!.totalSales;
  return (
    <Section
      tinted
      title="Trending products"
      text="Ranked by how many people bought them."
      action={<MoreLink href="/explore?sort=popular">See best sellers</MoreLink>}
    >
      <ol className="grid gap-x-10 lg:grid-cols-2">
        {products.map((product, index) => (
          <li key={product.id} style={huedStyle(product.hue)} className="hued group relative flex items-center gap-4 border-b border-ink/15 py-4 sm:gap-5">
            <span className="w-10 shrink-0 font-display text-4xl font-extrabold tabular-nums sm:w-14 sm:text-5xl" aria-hidden>
              {index + 1}
            </span>
            <Image
              src={product.thumbnail}
              alt=""
              width={160}
              height={120}
              className="aspect-[4/3] w-24 shrink-0 rounded-md object-cover transition-transform duration-200 group-hover:-rotate-3 sm:w-28"
            />
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-lg font-bold">
                <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
                  {product.name}
                </Link>
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                <Price price={product.price} />
                <Rating {...product.rating} />
              </div>
              <div className="mt-2.5 flex items-center gap-3 text-sm">
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink/10">
                  <span className="block h-full rounded-full bg-brand" style={{ width: `${(product.totalSales / most) * 100}%` }} />
                </span>
                <span className="w-16 text-right whitespace-nowrap text-dim">{product.totalSales} sold</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function AskMartique() {
  return (
    <section className="night sky bg-stage py-16 sm:py-24">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-3xl leading-[1.1] font-bold sm:text-[2.9rem]">Not sure what it&apos;s called? Describe it.</h2>
        <p className="mt-3 mb-8 max-w-xl text-lg">
          Our AI assistant reads your request and picks from products that are really in the shop, with a reason for each one.
        </p>
        <Finder />
      </div>
    </section>
  );
}

export function Recent({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <Section title="Recently added" text="Fresh on the shelves this month." action={<MoreLink href="/explore?sort=newest">See what&apos;s new</MoreLink>}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <li key={product.id} style={huedStyle(product.hue)} className="hued group relative">
            <div className="sticker relative aspect-[4/3] overflow-hidden rounded-lg bg-stage">
              <Image src={product.thumbnail} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <p className="mt-3 text-sm text-dim">{product.category.name}</p>
            <h3 className="truncate text-lg font-bold">
              <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
                {product.name}
              </Link>
            </h3>
            <Price price={product.price} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Creators({ stores }: { stores: Store[] }) {
  if (!stores.length) return null;
  return (
    <Section title="Featured creators" text="The people behind the work. Every shop is run by its maker.">
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stores.map((store) => (
          <li key={store.slug}>
            <CreatorCard store={store} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

const panel = "flex h-full flex-col rounded-xl bg-surface p-6 sticker";

/** Each promise is shown with a small piece of the real thing instead of an icon. */
export function WhyMartique({ sample }: { sample?: Product }) {
  return (
    <Section tinted title="Why choose Martique" text="Four promises, and what each one looks like when you shop here.">
      <ul className="grid gap-5 md:grid-cols-2">
        <li className={panel}>
          <div className="mb-6 flex items-center gap-3 rounded-lg bg-soft p-4">
            <LockKeyhole className="size-6 shrink-0" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">Payment confirmed</p>
              <p className="truncate text-sm text-dim">Checked with the payment company</p>
            </div>
            <Check className="size-6 rounded-full bg-success p-1 text-white" aria-hidden />
          </div>
          <h3 className="mt-auto text-2xl font-extrabold">Secure purchases</h3>
          <p className="mt-2 text-dim">
            You pay on Stripe or SSLCommerz. We never see your card, and an order only counts after the payment company confirms it.
          </p>
        </li>
        <li className={panel}>
          <div className="mb-6 flex items-center gap-3 rounded-lg bg-soft p-4">
            <span className="grid h-11 w-9 shrink-0 place-items-center rounded-sm bg-brand text-[0.65rem] font-bold text-white">
              {sample?.fileType ?? "ZIP"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{sample?.name ?? "Your file"}</p>
              <p className="text-sm text-dim">Ready now, and again next year</p>
            </div>
            <ArrowDownToLine className="size-6" aria-hidden />
          </div>
          <h3 className="mt-auto text-2xl font-extrabold">Instant downloads</h3>
          <p className="mt-2 text-dim">
            Files unlock the second a payment is confirmed. They stay in your purchases, including every update the creator makes.
          </p>
        </li>
        <li className={panel}>
          <div className="mb-6 rounded-lg bg-soft p-4">
            <div className="flex h-9 overflow-hidden rounded-md text-sm font-semibold">
              <span className="flex flex-[9] items-center bg-brand px-3 text-white">90% to the creator</span>
              <span className="grid flex-1 place-items-center bg-stage">10%</span>
            </div>
            <p className="mt-2.5 text-sm text-dim">
              <span className="in-bdt">From a {formatMoney(200000, "BDT")} sale, {formatMoney(180000, "BDT")} goes to the seller</span>
              <span className="in-usd">From a {formatMoney(2000, "USD")} sale, {formatMoney(1800, "USD")} goes to the seller</span>
            </p>
          </div>
          <h3 className="mt-auto text-2xl font-extrabold">Tools creators like using</h3>
          <p className="mt-2 text-dim">
            Upload, price and update products from one dashboard. Sales, commission and earnings are listed for every order.
          </p>
        </li>
        <li className={panel}>
          <dl className="mb-6 grid grid-cols-3 gap-3 rounded-lg bg-soft p-4 text-sm">
            <div>
              <dt className="text-dim">File</dt>
              <dd className="text-base font-semibold">{sample?.fileType ?? "ZIP"}</dd>
            </div>
            <div>
              <dt className="text-dim">Sold</dt>
              <dd className="text-base font-semibold">{sample?.totalSales ?? 0}</dd>
            </div>
            <div>
              <dt className="text-dim">Rating</dt>
              <dd className="text-base font-semibold">{sample?.rating.count ? sample.rating.average.toFixed(1) : "None yet"}</dd>
            </div>
          </dl>
          <h3 className="mt-auto text-2xl font-extrabold">Clear product information</h3>
          <p className="mt-2 text-dim">
            File type, size, last update and real sales are on every page. Only people who bought a product can review it.
          </p>
        </li>
      </ul>
    </Section>
  );
}

const steps = [
  { title: "Find it", text: "Search, filter by type and price, or describe what you need to the assistant. Compare up to three side by side." },
  { title: "Pay once", text: "Taka through SSLCommerz in Bangladesh, dollars through Stripe everywhere else. The price you see is the price you pay." },
  { title: "Download it", text: "Your file is ready as soon as the payment is confirmed, and it stays in your account." },
];

export function HowItWorks() {
  return (
    <>
      <Story steps={steps} />
      <Section title="How it works" text="From idea to file in about three minutes." className="lg:motion-safe:hidden">
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="border-t-4 border-ink pt-5">
              <span className="font-display text-6xl font-extrabold text-brand" aria-hidden>
                {index + 1}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold">{title}</h3>
              <p className="mt-2 text-dim">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

export function CustomerReviews({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;
  return (
    <Section tinted title="What buyers say" text="Only people who bought a product can review it.">
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <li key={review.id} className={panel}>
            <Stars value={review.rating} />
            <blockquote className="mt-4 text-lg text-pretty">{review.comment}</blockquote>
            <div className="mt-auto flex items-center gap-3 pt-6">
              <UserAvatar name={review.buyer.name} image={review.buyer.image} />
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
    </Section>
  );
}

export function SellBand({ stores }: { stores: Store[] }) {
  const products = stores.reduce((sum, store) => sum + store.productCount, 0);
  return (
    <section className="ends-bright border-t-2 border-ink bg-pop py-16 text-char sm:py-24">
      <div className="mx-auto grid w-full max-w-[84rem] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-3xl leading-[1.1] font-bold sm:text-[2.9rem]">Sell what you&apos;ve already made</h2>
          <p className="mt-4 max-w-xl text-lg opacity-85">
            That template you reuse, the patterns in your drafts, the script everybody asks for. Set a price, and keep 90% of every sale.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button asChild size="lg" variant="outline">
              <Link href="/become-a-seller">Become a seller</Link>
            </Button>
            {products > 0 && (
              <p className="opacity-85">
                {plural(products, "product")} by {stores.length} featured creators
              </p>
            )}
          </div>
        </div>
        <div aria-hidden className="sticker flex h-28 overflow-hidden rounded-xl font-groovy text-4xl sm:h-40 sm:text-6xl">
          <span className="flex flex-[9] items-end bg-cream p-4 text-char sm:p-6">90%</span>
          <span className="flex flex-1 items-end bg-brand p-2 text-base text-white sm:text-xl">10%</span>
        </div>
      </div>
    </section>
  );
}
