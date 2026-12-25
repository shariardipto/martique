import type { Metadata } from "next";
import { FeaturedCreators } from "@/features/dashboard/admin/creators";

export const metadata: Metadata = { title: "Featured creators" };

export default function Page() {
  return <FeaturedCreators />;
}
