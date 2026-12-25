import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Average and number of reviews, for cards and lists. */
export function Rating({ average, count, className }: { average: number; count: number; className?: string }) {
  if (!count) return <span className={cn("text-sm text-dim", className)}>No reviews yet</span>;
  return (
    <span className={cn("inline-flex items-center gap-1 text-sm whitespace-nowrap", className)}>
      <Star className="size-4 fill-brand text-brand" aria-hidden />
      <span className="sr-only">Rated </span>
      <span className="font-semibold tabular-nums">{average.toFixed(1)}</span>
      <span className="sr-only"> out of 5 from</span>
      <span className="text-dim">
        ({count}
        <span className="sr-only"> reviews</span>)
      </span>
    </span>
  );
}

/** Five stars for one review. */
export function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className={cn("inline-flex gap-0.5 align-middle", className)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={cn("size-4.5", n <= value ? "fill-brand text-brand" : "text-ink/25")} />
      ))}
    </span>
  );
}
