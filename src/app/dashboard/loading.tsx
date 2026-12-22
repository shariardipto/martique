import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div role="status" aria-label="Loading" className="grid gap-5">
      <Skeleton className="h-11 w-64 bg-ink/8" />
      <Skeleton className="h-32 bg-ink/8" />
      <Skeleton className="h-72 bg-ink/8" />
    </div>
  );
}
