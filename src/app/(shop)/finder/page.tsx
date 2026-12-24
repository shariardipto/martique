import type { Metadata } from "next";
import { FinderPage } from "@/features/finder/finder";

export const metadata: Metadata = {
  title: "Product finder",
  description: "Describe what you're making and our AI assistant picks products from the shop that fit.",
};

export default function Page() {
  return <FinderPage />;
}
