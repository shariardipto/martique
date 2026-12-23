import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import { CompareButton, WishlistButton } from "./card-actions";
import { Tilt } from "./tilt";

export const huedStyle = (hue: number) => ({ "--h": hue }) as CSSProperties;

/** Every card has the same size and stands on a base in its product's own colour. */
export function ProductCard({ product, note, eager }: { product: Product; note?: ReactNode; eager?: boolean }) {
  const href = `/products/${product.slug}`;
  return (
    <article
      style={huedStyle(product.hue)}
      className="hued group relative flex h-full flex-col rounded-xl bg-surface border-2 border-outline shadow-[-5px_6px_0_var(--stage-deep),-5px_6px_0_2px_var(--outline)] transition-[transform,box-shadow] duration-200 focus-within:outline-3 focus-within:outline-offset-4 focus-within:outline-brand hover:-translate-y-1 hover:translate-x-0.5 hover:shadow-[-8px_10px_0_var(--stage-deep),-8px_10px_0_2px_var(--outline)]"
    >
      <div className="relative">
        <div className="overflow-hidden rounded-t-xl bg-stage">
          <Tilt className="aspect-[4/3]">
            <Image
              src={product.thumbnail}
              alt=""
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="(min-width: 1280px) 420px, (min-width: 640px) 46vw, 92vw"
              className="object-cover"
            />
          </Tilt>
        </div>
        <div className="absolute top-3 right-3 z-10 flex gap-1.5">
          <CompareButton product={product} />
          <WishlistButton product={product} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <Link href={`/explore?category=${product.category.slug}`} className="relative z-10 truncate text-sm text-dim underline-offset-4 hover:underline">
            {product.category.name}
          </Link>
          <Rating {...product.rating} />
        </div>
        <h3 className="mt-2 line-clamp-2 min-h-[2lh] text-xl leading-tight font-bold">
          <Link href={href} className="outline-none after:absolute after:inset-0 after:rounded-xl">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 truncate text-dim">by {product.seller.name}</p>
        {note && <div className="mt-3 text-[0.95rem]">{note}</div>}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
          <Price price={product.price} className="text-xl" />
          <Button asChild variant="outline" size="sm" className="relative z-10">
            <Link href={href} tabIndex={-1} aria-label={`View details of ${product.name}`}>
              View details
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, className = "" }: { products: Product[]; className?: string }) {
  return (
    <ul className={`grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} eager={index < 3} />
        </li>
      ))}
    </ul>
  );
}
