"use client";

import { Check } from "lucide-react";
import { type Control, useWatch } from "react-hook-form";
import { ProductCard } from "@/features/products/product-card";
import { useProfile } from "@/features/sellers/seller-application";
import type { Category, Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BRAND_HUE } from "@/theme/hue";
import { Money, Panel } from "../parts";
import { useStats } from "../use-stats";
import { productSchema, type ProductValues } from "./product-schema";

type Watched = { control: Control<ProductValues> };

const noPicture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><path fill="#f6ebd8" d="M0 0h400v300H0z"/><g fill="none" stroke="#2e2c2f" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" opacity=".45"><rect x="130" y="88" width="140" height="112" rx="16"/><circle cx="172" cy="126" r="11"/><path d="m132 182 42-34 28 22 30-30 36 34"/></g></svg>',
)}`;

/** Prices for both currencies. The API rounds taka the same way. */
function usePrices(control: Control<ProductValues>) {
  const [price, discount] = useWatch({ control, name: ["price", "discount"] });
  const { data } = useStats("seller");
  const list = Math.round((Number(price) || 0) * 100);
  const lower = Math.round((Number(discount) || 0) * 100);
  const final = lower > 0 && lower < list ? lower : list;
  const both = (cents: number) => ({ USD: cents, BDT: Math.round((cents * (data?.takaPerDollar ?? 0)) / 100) * 100 });
  return { list: both(list), final: both(final), net: both(final - Math.round(final * 0.1)) };
}

/** What stays with the seller, while the price is typed. */
export function Payout({ control }: Watched) {
  const { net, final } = usePrices(control);
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-lg border-[2.5px] border-outline bg-[#fffaf0] px-4 py-3" aria-live="polite">
      <p>
        <span className="font-semibold">You get per sale</span>
        <span className="block text-sm text-dim">Martique keeps 10%.</span>
      </p>
      {final.USD > 0 ? <Money amount={net} className="text-2xl font-extrabold" /> : <span className="text-dim">Enter a price first</span>}
    </div>
  );
}

interface PreviewProps extends Watched {
  hue: number | null;
  categories: Category[];
  fileType: string;
}

/** The product as buyers will see it, with the same card as in the shop. */
export function ProductPreview({ control, hue, categories, fileType }: PreviewProps) {
  const [name, categoryId, thumbnail] = useWatch({ control, name: ["name", "categoryId", "thumbnail"] });
  const { list, final } = usePrices(control);
  const { data: profile } = useProfile();
  const category = categories.find(({ id }) => id === categoryId);
  const product: Product = {
    id: "preview",
    slug: "preview",
    name: name?.trim() || "Your product",
    shortDescription: "",
    thumbnail: thumbnail || noPicture,
    category: { name: category?.name ?? "Category", slug: "" },
    object: category?.object ?? "browser",
    hue: hue ?? category?.hue ?? BRAND_HUE,
    seller: { name: profile?.store?.name ?? "your store", slug: "" },
    price: { USD: { list: list.USD, final: final.USD }, BDT: { list: list.BDT, final: final.BDT } },
    rating: { average: 0, count: 0 },
    totalSales: 0,
    fileType,
    createdAt: "",
  };
  return (
    <section>
      <h2 className="mb-4 font-groovy text-2xl leading-tight tracking-normal">How buyers see it</h2>
      <div inert className="mx-auto max-w-96">
        <ProductCard product={product} />
      </div>
    </section>
  );
}

const steps = [
  { name: "Name and category", href: "#what-it-is", fields: ["name", "categoryId"] },
  { name: "Descriptions and tags", href: "#what-it-is", fields: ["shortDescription", "description", "tags"] },
  { name: "Thumbnail and previews", href: "#pictures", fields: ["thumbnail", "previews"] },
  { name: "Product file", href: "#the-file", fields: ["storageKey"] },
  { name: "Price", href: "#price", fields: ["price", "discount"] },
];

/** What is done and what is still missing, before anything is sent. */
export function Checklist({ control, title }: Watched & { title: string }) {
  const values = useWatch({ control });
  const answer = productSchema.safeParse(values);
  const open = new Set(answer.error?.issues.map(({ path }) => String(path[0])));
  return (
    <Panel title={title}>
      <ul className="grid gap-1">
        {steps.map(({ name, href, fields }) => {
          const done = !fields.some((field) => open.has(field));
          return (
            <li key={name}>
              <a href={href} className="group flex items-center gap-3 rounded-lg py-1.5 font-medium">
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border-[2.5px] border-outline transition-colors", done ? "bg-pop" : "bg-[#fffaf0]")}>
                  {done && <Check className="size-4 motion-safe:animate-[appear_320ms_cubic-bezier(0.3,1.7,0.5,1)]" strokeWidth={3.5} aria-hidden />}
                </span>
                <span className="underline-offset-4 group-hover:underline">{name}</span>
                <span className="ml-auto text-sm text-dim">{done ? "Done" : "Missing"}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
