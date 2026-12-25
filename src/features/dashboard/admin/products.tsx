"use client";

import { useQuery } from "@tanstack/react-query";
import { Archive, FileDown, Trash2 } from "lucide-react";
import Link from "next/link";
import { FoldSearching } from "@/components/art/people";
import { Price } from "@/components/shared/price";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { StaffProduct } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Ask } from "../actions";
import { DataTable, RowActions } from "../data-table";
import { Async, PageHeader } from "../parts";
import { ProductCell, productStatuses, ProductSummary, stacked } from "../product-parts";
import { Decide } from "./requests";
import { toast } from "sonner";
import { messageOf } from "@/lib/forms";

function ProductActions({ product }: { product: StaffProduct }) {
  const path = `/admin/products/${product.id}`;
  const sold = product.totalSales > 0;
  return (
    <>
      {product.status !== "approved" && product.status !== "archived" && (
        <Decide path={path} before={product.status} name={product.name} approved="Product approved" rejected="Product rejected" effect="The seller sees your reason next to the product and can fix it." />
      )}
      {product.status === "approved" && (
        <Ask
          trigger={
            <Button size="icon-sm" variant="ghost" aria-label="Archive" data-hint="Archive">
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
            <Button size="icon-sm" variant="ghost" className="text-danger" aria-label="Delete" data-hint="Delete">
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
    </>
  );
}

export function AdminProducts() {
  return (
    <>
      <PageHeader art={<FoldSearching />} title="Products" text="Look at the file and the page before you approve a product." />
      <DataTable<StaffProduct>
        path="/admin/products"
        rowKey={(product) => product.id}
        rowHref={(product) => `/dashboard/admin/products/${product.id}`}
        search="Product or seller"
        filters={[productStatuses]}
        empty={{ title: "No products yet", text: "Products that sellers send in will be listed here." }}
        columns={[
          { head: "Product", card: "title", cell: (product) => <ProductCell product={product} note={product.category.name} href={`/dashboard/admin/products/${product.id}`} /> },
          { head: "Seller", cell: (product) => product.seller.name },
          { head: "Price", cell: (product) => <Price price={product.price} className={stacked} /> },
          { head: "Status", card: "mark", cell: (product) => <StatusBadge status={product.status} /> },
          { head: "Submitted", card: "when", cell: (product) => <span className="whitespace-nowrap">{formatDate(product.createdAt)}</span> },
          {
            head: "Actions",
            card: "actions",
            cell: (product) => (
              <RowActions>
                <Button asChild size="sm" variant="outline" className={cn(product.status === "pending" && "@max-[21.5rem]:hidden @list:@max-[64rem]:hidden")}>
                  <Link href={`/dashboard/admin/products/${product.id}`}>View</Link>
                </Button>
                <ProductActions product={product} />
              </RowActions>
            ),
          },
        ]}
      />
    </>
  );
}

export function AdminProduct({ id }: { id: string }) {
  const product = useQuery({
    queryKey: ["detail", "admin-product", id],
    queryFn: ({ signal }) => api<{ data: StaffProduct }>(`/admin/products/${id}`, { signal }).then(({ data }) => data),
  });
  return (
    <>
      <Async whole query={product}>
        {(data) => (
          <>
            <PageHeader
              back={{ href: "/dashboard/admin/products", label: "Products" }}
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
