import type { ReactNode } from "react";
import { FoldSearching } from "@/components/art/people";
import { cn } from "@/lib/utils";

/** An empty list says what would be here and what to do next. */
export function EmptyState({ title, text, children, className }: { title: string; text: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border-[3px] border-dashed border-ink/20 px-6 py-10 text-center", className)}>
      <FoldSearching className="mx-auto w-44" />
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-dim">{text}</p>
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
