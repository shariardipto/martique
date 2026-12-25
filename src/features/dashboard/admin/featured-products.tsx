"use client";

import { useQuery } from "@tanstack/react-query";
import { Plus, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CartonBack, CartonFlap } from "@/components/art/line";
import { CartonOfStars } from "@/components/art/office";
import { cleatImage, railImage } from "@/components/art/patterns";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { plural } from "@/lib/format";
import type { Category, Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PageHeader } from "../parts";
import { ProductCell, stacked } from "../product-parts";
import { Choice, Place } from "./choice";

/** `onSale` is only there for picked products. All others are on sale. */
type Featured = Product & { onSale?: boolean };

/** Always one line, because the belts of all boxes next to each other have to meet. */
const meta = "mt-2 w-full truncate px-1 text-sm text-dim";

/** One slice of the belt. Slices next to each other make one long belt. */
const Belt = () => (
  <span aria-hidden className="relative block aspect-[176/58] w-full shrink-0 bg-[size:50%_100%] sm:aspect-[352/58] sm:bg-[size:25%_100%]" style={{ backgroundImage: railImage }}>
    <span className="absolute inset-x-0 top-0 h-[17.3%] bg-[size:12.5%_100%] sm:bg-[size:6.25%_100%]" style={{ backgroundImage: cleatImage }} />
  </span>
);

/** A product in its open carton, like on the packing line of the home page. */
function Carton({ product, at }: { product: Featured; at: number }) {
  const { average, count } = product.rating;
  const away = product.onSale === false;
  return (
    <>
      <span className="@container flex w-full flex-1 flex-col justify-end px-2 sm:px-3">
        <span className={cn("mx-auto flex w-[calc(var(--u)*350)] flex-1 flex-col justify-end [--u:calc(min(100cqw,16rem)/350)]", away && "opacity-55 grayscale")}>
          <span className="relative mx-[calc(var(--u)*22)] block transition-transform duration-500 ease-[cubic-bezier(0.3,1.7,0.5,1)]">
            <CartonBack className="absolute -inset-x-[calc(var(--u)*22)] -bottom-[calc(var(--u)*2)] w-[calc(var(--u)*350)]" />
            <span className="-mb-[calc(var(--u)*24)] block origin-bottom rounded-t-[calc(var(--u)*24)] border-[3px] border-b-0 border-char bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-[calc(var(--u)*11)] pb-[calc(var(--u)*40)] transition-transform duration-500 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover:-translate-y-[4%] group-hover:-rotate-[1.5deg]">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[calc(var(--u)*14)] border-[2.5px] border-char bg-stage">
                <Image src={product.thumbnail} alt="" fill loading="eager" draggable={false} sizes="240px" className="object-cover" />
              </span>
            </span>
            <Place at={at} className="-top-2 -left-2" />
          </span>
          <span className="relative -mb-0.5 flex min-h-[calc(var(--u)*150)] flex-col justify-center rounded-b-[calc(var(--u)*8)] border-[3px] border-char bg-[#fffaf0] px-2 pt-[calc(var(--u)*44)] pb-2.5">
            <CartonFlap className="absolute -inset-x-[3px] -top-[3px] w-[calc(100%+6px)]" />
            <span className="line-clamp-2 text-[0.95rem] leading-tight font-semibold wrap-anywhere sm:text-base">{product.name}</span>
            <span className="mt-0.5 truncate text-sm text-dim">by {product.seller.name}</span>
          </span>
        </span>
      </span>
      <Belt />
      <span className={meta}>
        {away ? (
          "Off sale, not shown"
        ) : (
          <>
            {count ? (
              <>
                <Star aria-hidden className="mr-1 inline size-3.5 fill-[#ffb640] align-[-0.1em] text-char" />
                {average.toFixed(1)} of 5
              </>
            ) : (
              "No reviews"
            )}
            , {plural(product.totalSales, "sale")}
          </>
        )}
      </span>
    </>
  );
}

export function FeaturedProducts() {
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api<{ data: Category[] }>("/categories", { guest: true }).then(({ data }) => data),
  });
  return (
    <>
      <PageHeader
        art={<CartonOfStars />}
        title="Featured products"
        text="The boxes at the start of the home page. Let the ratings decide, or pick them yourself."
        action={
          <Button asChild variant="outline">
            <Link href="/#featured" target="_blank">
              See it on the home page
            </Link>
          </Button>
        }
      />
      <Choice<Featured>
        path="/admin/products/choice"
        what="products"
        auto="The six products with the best ratings. It changes by itself when new reviews come in."
        manual="You pick up to six products and put them in order. They stay until you change them."
        order="Best ratings first"
        none="Pick at least one product."
        hint="Drag a box to another place, or use the arrows below it."
        panel="overflow-hidden bg-surface"
        grid="-mx-5 grid grid-cols-2 gap-y-9 sm:-mx-7 sm:grid-cols-3"
        place="hued"
        itemStyle={({ hue }) => huedStyle(hue)}
        item={(product, index) => <Carton product={product} at={index} />}
        free={(open) => (
          <>
            <span className="@container flex w-full flex-1 flex-col justify-end px-2 sm:px-3">
              {open && (
                <span className="mx-auto mb-1 flex aspect-[5/4] w-[min(100cqw,16rem)] flex-col items-center justify-center gap-2 rounded-lg border-[3px] border-dashed border-ink/30">
                  <Plus className="size-7 opacity-60" />
                  Free place
                </span>
              )}
            </span>
            <Belt />
            <span className={meta}>&nbsp;</span>
            {/* As high as the buttons of the others, so the belt goes on in one line. */}
            {open && <span className="h-12" />}
          </>
        )}
        list={{
          title: "Products to pick from",
          path: "/products?sort=popular",
          search: "Product, seller or tag",
          filters: [{ name: "category", label: "Category", list: true, all: "All categories", options: categories.map(({ slug, name }) => ({ value: slug, label: name })) }],
          empty: { title: "Nothing on sale yet", text: "Approve a product first. Then you can put it on the home page." },
          columns: () => [
            { head: "Product", card: "title", cell: (row) => <ProductCell product={row} note={row.category.name} href={`/dashboard/admin/products/${row.id}`} /> },
            { head: "Seller", cell: (row) => row.seller.name },
            { head: "Price", cell: (row) => <Price price={row.price} className={stacked} /> },
            { head: "Rating", cell: (row) => (row.rating.count ? <Rating {...row.rating} /> : "None yet") },
            { head: "Sales", cell: (row) => row.totalSales },
          ],
        }}
      />
    </>
  );
}
