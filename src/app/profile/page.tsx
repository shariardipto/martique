import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/guards";

/** One short address for everyone's profile. */
export default async function ProfilePage() {
  const { role } = await requireRole(["buyer", "seller", "admin"], "/profile");
  redirect(`/dashboard/${role}/profile`);
}
