import type { Metadata } from "next";
import { Categories } from "@/features/dashboard/admin/categories";

export const metadata: Metadata = { title: "Categories" };

export default function Page() {
  return <Categories />;
}
