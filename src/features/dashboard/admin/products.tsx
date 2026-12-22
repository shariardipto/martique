"use client";

import { useQuery } from "@tanstack/react-query";
import { Archive, ArrowLeft, FileDown, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Price } from "@/components/shared/price";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { StaffProduct } from "@/lib/types";
import { Ask } from "../actions";
import { DataTable } from "../data-table";
import { Async, PageHeader } from "../parts";
import { ProductCell, productStatuses, ProductSummary } from "../product-parts";
import { Decide } from "./requests";
import { toast } from "sonner";
import { messageOf } from "@/lib/forms";

function ProductActions({ product }: { product: StaffProduct }) {
  const path = `/admin/products/${product.id}`;
  const sold = product.totalSales > 0;
  return (
    <span className="flex items-center gap-1">
      {product.status !== "approved" && product.status !== "archived" && (
        <Decide path={path} name={product.name} approved="Product approved" rejected="Product rejected" effect="The seller sees your reason next to the product and can fix it." />
      )}
      {product.status === "approved" && (
        <Ask
          trigger={
            <Button size="icon-sm" variant="ghost" aria-label="Archive" title="Archive">
              <Archive />
            </Button>
          }
          title="Archive this product?"
          text={`${product.name} leaves the shop. People who bought it keep their download.`}
          confirm="Archive product"
          done="Product archived"
          request={() => ({ path: `${path}/archive`, method: "POST" })}
        />
      )}
      {!(sold && product.status === "archived") && (
        <Ask
          trigger={
            <Button size="icon-sm" variant="ghost" className="text-danger" aria-label="Delete" title="Delete">
              <Trash2 />
            </Button>
          }
          title="Delete this product?"
          text={sold ? `${product.name} has been sold, so it's archived instead. Buyers keep what they paid for.` : `${product.name} and its file will be gone for good.`}
          confirm={sold ? "Archive product" : "Delete product"}
          done={sold ? "Product archived" : "Product deleted"}
          danger
          request={() => ({ path, method: "DELETE" })}
        />
      )}
    </span>
  );
}

export function AdminProducts() {
  return (
    <>
      <PageHeader title="Products" text="Look at the file and the page before you approve a product." />
      <DataTable<StaffProduct>
        path="/admin/products"
        rowKey={(product) => product.id}
        search="Search by product or seller"
        filters={[productStatuses]}
        empty={{ title: "No products yet", text: "Products that sellers send in will be listed here." }}
        columns={[
          { head: "Product", wide: true, cell: (product) => <ProductCell product={product} /> },
          { head: "Seller", cell: (product) => product.seller.name },
          { head: "Category", cell: (product) => product.category.name },
          { head: "Price", cell: (product) => <Price price={product.price} /> },
          { head: "Status", cell: (product) => <StatusBadge status={product.status} /> },
          { head: "Submitted", cell: (product) => <span className="whitespace-nowrap">{formatDate(product.createdAt)}</span> },
          {
            head: "Actions",
            wide: true,
            cell: (product) => (
              <span className="flex items-center gap-1">
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/admin/products/${product.id}`}>View</Link>
                </Button>
                <ProductActions product={product} />
              </span>
            ),
          },
        ]}
      />
    </>
  );
}

export function AdminProduct({ id }: { id: string }) {
  const router = useRouter();
  const product = useQuery({
    queryKey: ["detail", "admin-product", id],
    queryFn: ({ signal }) => api<{ data: StaffProduct }>(`/admin/products/${id}`, { signal }).then(({ data }) => data),
  });
  return (
    <>
      <button type="button" onClick={() => router.push("/dashboard/admin/products")} className="mb-5 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline">
        <ArrowLeft className="size-4" aria-hidden /> Products
      </button>
      <Async query={product}>
        {(data) => (
          <>
            <PageHeader
              title={data.name}
              action={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      api<{ data: { url: string } }>(`/admin/products/${id}/file`, { method: "POST" })
                        .then(({ data: { url } }) => window.location.assign(url))
                        .catch((error) => toast.error(messageOf(error)))
                    }
                  >
                    <FileDown /> Check the file
                  </Button>
                  <ProductActions product={data} />
                </>
              }
            />
            <ProductSummary product={data} />
          </>
        )}
      </Async>
    </>
  );
}
