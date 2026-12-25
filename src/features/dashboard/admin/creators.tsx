"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { BubbleRing, CreatorFace } from "@/components/art/creators";
import { BitBlows } from "@/components/art/office";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { facesOf } from "@/features/sellers/looks";
import { VerifiedBadge } from "@/features/sellers/verified-badge";
import { plural } from "@/lib/format";
import type { Store } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PageHeader } from "../parts";
import { Choice, Place } from "./choice";

type Creator = Pick<Store, "name" | "slug" | "image" | "verified" | "productCount" | "totalSales" | "rating" | "ratingCount">;

const Face = ({ creator, face, className }: { creator: Creator; face: number; className?: string }) => (
  <Avatar className={cn("overflow-hidden", className)}>
    {creator.image && <AvatarImage src={creator.image} alt="" className="object-cover" />}
    <AvatarFallback>
      <CreatorFace look={face} className="size-full" />
    </AvatarFallback>
  </Avatar>
);

export function FeaturedCreators() {
  return (
    <>
      <PageHeader
        art={<BitBlows />}
        title="Featured creators"
        text="The bubbles on the home page. Let sales decide, or pick them yourself."
        action={
          <Button asChild variant="outline">
            <Link href="/#creators" target="_blank">
              See it on the home page
            </Link>
          </Button>
        }
      />
      <Choice<Creator>
        path="/admin/creators/choice"
        what="creators"
        auto="The four best sellers with something on sale. It changes by itself when sales change."
        manual="You pick up to eight shops and put them in order. They stay until you change them."
        order="Best sellers first"
        none="Pick at least one shop."
        hint="Drag a bubble to another place, or use the arrows below it."
        panel="night bg-stage"
        grid="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-4"
        place=""
        item={(creator, index, shown) => (
          <>
            <span className={cn("relative block size-32 xl:size-36", !creator.productCount && "opacity-50 grayscale")}>
              <Face creator={creator} face={facesOf(shown)(creator.slug)} className="roll absolute inset-[17%] size-[66%] [--roll:10deg]" />
              <BubbleRing look={index} className="roll [--roll:-20deg]" />
              <Place at={index} className="top-1 left-1" />
            </span>
            <span className="mt-1 w-full px-1 leading-tight font-semibold wrap-anywhere">
              {creator.name}
              {creator.verified && <VerifiedBadge className="ml-1.5 inline-flex align-[-0.2em]" />}
            </span>
            <span className="mt-1 text-sm text-dim">{creator.productCount ? `${plural(creator.productCount, "product")}, ${plural(creator.totalSales, "sale")}` : "Nothing on sale, so not shown"}</span>
          </>
        )}
        free={(open) =>
          open && (
            <>
              <span className="grid size-32 place-items-center xl:size-36">
                <span className="grid size-[72%] place-items-center rounded-full border-[3px] border-dashed border-ink/30">
                  <Plus className="size-7 opacity-60" />
                </span>
              </span>
              <span className="mt-1">Free place</span>
            </>
          )
        }
        list={{
          title: "Shops to pick from",
          path: "/admin/creators",
          search: "Name of the shop",
          empty: { title: "No shops yet", text: "Approve a seller first. Then you can put them on the home page." },
          blocked: (row) => (row.productCount ? undefined : "Nothing on sale yet"),
          columns: (picked) => {
            const faceOf = facesOf(picked);
            return [
              {
                head: "Shop",
                wide: "plain",
                cell: (row) => (
                  <span className="flex min-w-0 items-center gap-3">
                    <Face creator={row} face={faceOf(row.slug)} className="size-11 border-[2.5px] border-outline after:hidden" />
                    <Link href={`/sellers/${row.slug}`} target="_blank" className="min-w-0 font-semibold wrap-anywhere">
                      <span className="brush-hover">{row.name}</span>
                    </Link>
                    {row.verified && <VerifiedBadge className="shrink-0" />}
                  </span>
                ),
              },
              { head: "Products", cell: (row) => row.productCount || <span className="text-dim">None on sale</span> },
              { head: "Sales", cell: (row) => row.totalSales },
              { head: "Rating", cell: (row) => (row.ratingCount ? `${row.rating.toFixed(1)} of 5 (${row.ratingCount})` : "None yet") },
            ];
          },
        }}
      />
    </>
  );
}
