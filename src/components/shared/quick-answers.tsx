import { Plus } from "lucide-react";
import Link from "next/link";
import type { Answer } from "@/lib/answers";
import { cn } from "@/lib/utils";

/** Questions that fold out, one at a time. The first one is open. */
export const QuickAnswers = ({ items, className }: { items: Answer[]; className?: string }) => (
  <div className={cn("grid gap-3", className)}>
    {items.map(({ question, answer, link }, i) => (
      <details
        key={question}
        name="answers"
        open={i === 0}
        className="group rounded-2xl border-[2.5px] border-outline bg-surface [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-300 open:[&::details-content]:h-auto"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl py-3 pr-3.5 pl-5 text-lg leading-snug font-bold [&::-webkit-details-marker]:hidden">
          {question}
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border-[2.5px] border-outline bg-[#fffaf0] transition group-open:rotate-45 group-open:bg-pop">
            <Plus className="size-4.5 stroke-3" />
          </span>
        </summary>
        <p className="pr-6 pb-4.5 pl-5 text-dim">
          {answer}{" "}
          {link && (
            <Link href={link.href} className="font-semibold whitespace-nowrap text-ink underline underline-offset-4">
              {link.label}
            </Link>
          )}
        </p>
      </details>
    ))}
  </div>
);
