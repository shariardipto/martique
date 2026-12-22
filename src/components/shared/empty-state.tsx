import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

/** An empty list says what would be here and what to do next. */
export function EmptyState({ title, text, children, className }: { title: string; text: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-dashed border-ink/25 px-6 py-14 text-center", className)}>
      <LogoMark className="mx-auto h-10 opacity-30" />
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-dim">{text}</p>
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
