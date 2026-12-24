import Link from "next/link";
import { type CSSProperties, useId } from "react";
import { cn } from "@/lib/utils";

/** One brush stroke. The same shape is in `src/app/icon.svg`. */
export const STROKE =
  "M27 89C15 93 5 88 6 73C7.5 49 27 11 44 10C55 9.4 57 20 56 33C55 45 52.5 57 55 62C62 58 69 28 81 27C90 26.4 90.5 36 89.5 46C88.5 56 87 67 91 68.5C95 69.5 100 65.5 105 60C100 70.5 93 78 86.5 78C77.5 78 77.5 66 78.5 56C79.5 47 81 40 78.5 39C72 42 64.5 85 50.5 85C39.5 85 39.5 70 40.5 57C41.5 45 43 34 39.5 33C31 36 17.5 67 20 80C21 85 23 88 27 89z";

/** The way of the brush through the M. */
const WAY = "M25 92C8 90 10 70 17 54C24 36 36 14 47 18C54 22 47 42 47 60C48 76 52 80 58 70C66 54 72 32 83 33C89 36 81 52 83 66C85 78 94 74 106 59";

/** The M of Martique, written with a brush. Takes the text colour. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="4 8 103 84" fill="currentColor" aria-hidden className={cn("h-7 w-auto", className)}>
      <path d={STROKE} />
    </svg>
  );
}

/** `short` shows only the M on computers. The name stays there for screen readers. */
export function Logo({ className, short }: { className?: string; short?: boolean }) {
  const id = useId();
  return (
    <Link href="/" className={cn("group/logo inline-flex items-center gap-2.5 rounded-sm", className)}>
      {/* Point at it, and the brush writes the M again. */}
      <svg viewBox="4 8 103 84" fill="currentColor" aria-hidden className={cn("h-7 w-auto sm:h-8", short && "lg:h-11")}>
        <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={112} height={100}>
          <path d={WAY} fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" className="motion-safe:group-hover/logo:animate-[write_850ms_cubic-bezier(0.5,0,0.3,1)]" />
        </mask>
        <path d={STROKE} className="motion-safe:group-hover/logo:[mask:var(--brush)]" style={{ "--brush": `url(#${id})` } as CSSProperties} />
      </svg>
      <span className={cn("font-groovy text-[1.3rem] leading-none sm:text-[1.65rem]", short && "lg:sr-only")}>
        Martique
      </span>
    </Link>
  );
}
