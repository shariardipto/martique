import { BadgeCheck } from "lucide-react";

export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span title="Identity checked by Martique" className={className}>
      <BadgeCheck className="size-5 fill-brand text-white" aria-hidden />
      <span className="sr-only">Verified seller</span>
    </span>
  );
}
