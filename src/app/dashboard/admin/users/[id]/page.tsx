import type { Metadata } from "next";
import { UserPage } from "@/features/dashboard/admin/users";

export const metadata: Metadata = { title: "User" };

export default async function Page({ params }: PageProps<"/dashboard/admin/users/[id]">) {
  return <UserPage id={(await params).id} />;
}
