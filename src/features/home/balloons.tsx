import Link from "next/link";
import type { CSSProperties } from "react";
import { Balloon } from "@/components/art/balloons";
import { Stars } from "@/components/shared/rating";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Turns } from "./turns";

/**
 * What buyers say, floating by on balloons. Six in one line on computers, up and down so they fit between each other, otherwise three or two in a row.
 * Sizes are numbers of `--u`, one unit of the drawing.
 */
export function Balloons({ reviews }: { reviews: Review[] }) {
  return (
    <Turns
      className={cn(
        "relative mx-auto grid max-w-[84rem] grid-cols-2 gap-x-3 gap-y-8 px-4 sm:grid-cols-3 sm:gap-x-6 sm:px-8",
        reviews.length > 3 && "lg:grid-cols-6 lg:gap-0 lg:px-12 xl:px-14",
        "max-sm:[&>li:nth-child(2n)]:translate-y-14 sm:max-lg:[&>li:nth-child(3n+2)]:translate-y-16",
      )}
    >
      {reviews.map((review, index) => (
        <li key={review.id} data-turn="" className={cn("@container relative", reviews.length > 3 && "lg:-mx-[11%] lg:nth-[2n]:mt-[92%] lg:nth-[4n+1]:mt-[8%]")}>
          <figure style={{ animationDelay: `${-index * 2.3}s`, animationDuration: `${7 + (index % 3)}s` } as CSSProperties} className="[--u:0.3334cqw] motion-safe:animate-[hover-air_7s_ease-in-out_infinite]">
            <div className="relative transition-transform duration-700 ease-out on:-translate-y-3">
              <Balloon id={review.id} look={index} face={review.buyer.image} />
              <div className="day absolute top-[calc(var(--u)*50)] inset-x-[calc(var(--u)*54)] sm:inset-x-[calc(var(--u)*61)] flex h-[calc(var(--u)*206)] flex-col items-center justify-center text-center">
                <Stars value={review.rating} className="[&_svg]:size-[calc(var(--u)*20)] sm:[&_svg]:size-[max(0.8rem,calc(var(--u)*18))]" />
                <blockquote className="mt-[calc(var(--u)*8)] line-clamp-5 text-[max(0.7rem,calc(var(--u)*22))] sm:text-[max(0.8rem,calc(var(--u)*19))] leading-[1.28] font-medium text-balance">{review.comment}</blockquote>
              </div>
            </div>
            <figcaption className="pt-2 text-center text-sm leading-snug lg:px-[5%] lg:max-xl:text-[0.8rem] xl:text-[0.95rem]">
              <span className="font-semibold">{review.buyer.name}</span> <span className="text-dim max-sm:sr-only">bought</span>
              <Link href={`/products/${review.product.slug}`} className="mx-auto brush-room line-clamp-2 w-fit after:absolute after:inset-0">
                <span className="brush">{review.product.name}</span>
              </Link>
            </figcaption>
          </figure>
        </li>
      ))}
    </Turns>
  );
}
