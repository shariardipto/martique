import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardShell } from "@/features/dashboard/shell";
import { OnItsWay } from "@/features/notices/on-its-way";
import { requireRole } from "@/lib/auth/guards";

export const metadata: Metadata = { title: { default: "Dashboard", template: "%s | Martique dashboard" }, robots: { index: false } };

async function Shell({ children }: { children: React.ReactNode }) {
  const { name, email, image, role } = await requireRole(["buyer", "seller", "admin"], "/dashboard");
  return <DashboardShell person={{ name, email, image, role }}>{children}</DashboardShell>;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    // While the login is checked there is no menu yet, so the loader fills the screen.
    <Suspense fallback={<OnItsWay whole />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
