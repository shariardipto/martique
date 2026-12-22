import { requireRole } from "@/lib/auth/guards";

export default async function BuyerLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["buyer", "seller"], "/dashboard/buyer");
  return children;
}
