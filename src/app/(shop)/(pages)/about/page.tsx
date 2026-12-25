import type { Metadata } from "next";
import { Beliefs, BuiltInDhaka, MeetTheCrew, ShopFront } from "@/features/about";
import { publicList } from "@/lib/api";
import type { Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "About",
  description: "Why Martique exists, what we believe, and who runs the shop.",
};

export default async function AboutPage() {
  const categories = await publicList<Category>("/categories");
  return (
    <>
      <ShopFront categories={categories} />
      <Beliefs />
      <MeetTheCrew />
      <BuiltInDhaka />
    </>
  );
}
