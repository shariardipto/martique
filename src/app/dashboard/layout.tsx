import type { Metadata } from "next";
import { DashboardShell } from "@/features/dashboard/shell";
import { requireRole } from "@/lib/auth/guards";

export const metadata: Metadata = { title: { default: "Dashboard", template: "%s | Martique dashboard" }, robots: { index: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { name, email, image, role } = await requireRole(["buyer", "seller", "admin"], "/dashboard");
  return <DashboardShell person={{ name, email, image, role }}>{children}</DashboardShell>;
}
