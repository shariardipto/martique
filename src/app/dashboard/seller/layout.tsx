import { requireRole } from "@/lib/auth/guards";

export default async function SellerLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["seller"], "/dashboard/seller");
  return children;
}
