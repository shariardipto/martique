import type { Metadata } from "next";
import { MissingAnywhere } from "@/features/notices/missing-page";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <MissingAnywhere />;
}
