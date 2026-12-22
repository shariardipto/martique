import type { Metadata } from "next";
import { Users } from "@/features/dashboard/admin/users";

export const metadata: Metadata = { title: "Users" };

export default function Page() {
  return <Users />;
}
