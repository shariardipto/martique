"use client";

import ShopLayout from "@/app/(shop)/layout";
import Missing from "./missing";

export default function MissingWithMenu() {
  return (
    <ShopLayout>
      <Missing kind="page" />
    </ShopLayout>
  );
}
