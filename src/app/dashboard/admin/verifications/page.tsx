import type { Metadata } from "next";
import { Verifications } from "@/features/dashboard/admin/requests";

export const metadata: Metadata = { title: "Verification" };

export default function Page() {
  return <Verifications />;
}
