import type { Metadata } from "next";
import { Downloads } from "@/features/dashboard/buyer/downloads";

export const metadata: Metadata = { title: "Downloads" };

export default function Page() {
  return <Downloads />;
}
