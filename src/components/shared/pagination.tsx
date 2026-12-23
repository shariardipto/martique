import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  /** Pages with their own address use links. Tables inside the dashboard use a click. */
  href?: (page: number) => string;
  onPage?: (page: number) => void;
}

export function Pagination({ page, totalPages, href, onPage }: PaginationProps) {
  if (totalPages < 2) return null;
  const near = [...new Set([1, page - 1, page, page + 1, totalPages])].filter((n) => n >= 1 && n <= totalPages);

  const item = (target: number, label: React.ReactNode, name: string, current = false) => {
    const off = target < 1 || target > totalPages;
    const arrow = typeof label !== "number";
    const variant = arrow ? "outline" : "ghost";
    const look = cn("tabular-nums", current && "border-[2.5px] border-outline bg-pop text-char hover:bg-pop", arrow && "mx-2");
    if (href && !off) {
      return (
        <Button asChild variant={variant} size="icon" className={look}>
          <Link href={href(target)} aria-label={name} aria-current={current ? "page" : undefined}>
            {label}
          </Link>
        </Button>
      );
    }
    return (
      <Button type="button" variant={variant} size="icon" className={look} aria-label={name} aria-current={current ? "page" : undefined} disabled={off} onClick={onPage && (() => onPage(target))}>
        {label}
      </Button>
    );
  };

  return (
    <nav aria-label="Pages" className="flex items-center justify-center gap-1">
      {item(page - 1, <ArrowLeft />, "Previous page")}
      {near.map((n, i) => (
        <span key={n} className="contents">
          {i > 0 && n - near[i - 1]! > 1 && <span className="px-1 text-dim">…</span>}
          {item(n, n, `Page ${n}`, n === page)}
        </span>
      ))}
      {item(page + 1, <ArrowRight />, "Next page")}
    </nav>
  );
}
