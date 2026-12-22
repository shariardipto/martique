import { cn } from "@/lib/utils";

const good = "bg-success-soft text-success";
const wait = "bg-warning-soft text-warning";
const bad = "bg-danger-soft text-danger";
const quiet = "bg-ink/8 text-ink";

const looks: Record<string, { label: string; look: string }> = {
  approved: { label: "Approved", look: good },
  active: { label: "Active", look: good },
  paid: { label: "Paid", look: good },
  completed: { label: "Completed", look: good },
  pending: { label: "Pending", look: wait },
  unpaid: { label: "Unpaid", look: wait },
  initiated: { label: "Waiting", look: wait },
  rejected: { label: "Rejected", look: bad },
  failed: { label: "Failed", look: bad },
  blocked: { label: "Blocked", look: bad },
  removed: { label: "Removed", look: bad },
  archived: { label: "Archived", look: quiet },
  cancelled: { label: "Cancelled", look: quiet },
  inactive: { label: "Off", look: quiet },
};

/** The word always says the status. The colour only helps. */
export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const { label, look } = looks[status] ?? { label: status, look: quiet };
  return (
    <span className={cn("inline-flex w-fit items-center gap-1.5 rounded-sm px-2.5 py-1 text-sm font-semibold whitespace-nowrap", look, className)}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {label}
    </span>
  );
}
