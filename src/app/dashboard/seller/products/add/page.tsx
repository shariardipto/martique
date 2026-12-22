import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/parts";
import { ProductForm } from "@/features/dashboard/seller/product-form";

export const metadata: Metadata = { title: "Add product" };

export default function Page() {
  return (
    <>
      <PageHeader title="Add product" text="New products are checked by an admin before they go on sale." />
      <ProductForm />
    </>
  );
}
