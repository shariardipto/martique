import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/guards";

/** After login everyone comes here first and goes on to the dashboard of their role. */
export default async function DashboardPage() {
  const { role } = await requireRole(["buyer", "seller", "admin"], "/dashboard");
  redirect(`/dashboard/${role}`);
}
