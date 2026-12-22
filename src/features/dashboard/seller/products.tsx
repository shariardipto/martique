"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { StaffProduct } from "@/lib/types";
import { Ask } from "../actions";
import { DataTable } from "../data-table";
import { Async, PageHeader } from "../parts";
import { ProductCell, productStatuses, ProductSummary } from "../product-parts";
import { ProductForm } from "./product-form";

function RemoveButton({ product }: { product: StaffProduct }) {
  const sold = product.totalSales > 0;
  if (sold && product.status === "archived") return null;
  return (
    <Ask
      trigger={
        <Button size="sm" variant="ghost" className="text-danger">
          {sold ? "Archive" : "Delete"}
        </Button>
      }
      title={sold ? "Archive this product?" : "Delete this product?"}
      text={
        sold
          ? `${product.name} leaves the shop. People who bought it keep their download, and you can put it back later.`
          : `${product.name} and its file will be gone for good. Nobody has bought it yet.`
      }
      confirm={sold ? "Archive product" : "Delete product"}
      done={sold ? "Product archived" : "Product deleted"}
      danger
      request={() => ({ path: `/seller/products/${product.id}`, method: "DELETE" })}
    />
  );
}

export function MyProducts() {
  return (
    <>
      <PageHeader
        title="My products"
        action={
          <Button asChild>
            <Link href="/dashboard/seller/products/add">Add product</Link>
          </Button>
        }
      />
      <DataTable<StaffProduct>
        path="/seller/products"
        rowKey={(product) => product.id}
        search="Search your products"
        filters={[productStatuses]}
        empty={{
          title: "No products yet",
          text: "Add your first one. It goes on sale after an admin has looked at it.",
          action: (
            <Button asChild>
              <Link href="/dashboard/seller/products/add">Add product</Link>
            </Button>
          ),
        }}
        columns={[
          { head: "Product", wide: true, cell: (product) => <ProductCell product={product} /> },
          { head: "Category", cell: (product) => product.category.name },
          { head: "Price", cell: (product) => <Price price={product.price} /> },
          { head: "Sales", cell: (product) => product.totalSales },
          { head: "Rating", cell: (product) => (product.rating.count ? <Rating {...product.rating} /> : <span className="text-sm whitespace-nowrap text-dim">None yet</span>) },
          {
            head: "Status",
            cell: (product) => (
              <div className="max-w-60 max-md:text-right">
                <StatusBadge status={product.status} />
                {product.rejectionReason && <p className="mt-1.5 text-sm text-danger">{product.rejectionReason}</p>}
              </div>
            ),
          },
          { head: "Created", cell: (product) => <span className="whitespace-nowrap">{formatDate(product.createdAt)}</span> },
          {
            head: "Actions",
            wide: true,
            cell: (product) => (
              <span className="flex gap-2">
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/seller/products/${product.id}`}>View</Link>
                </Button>
                <RemoveButton product={product} />
              </span>
            ),
          },
        ]}
      />
    </>
  );
}

/** Details first, and the form behind an "Edit" button. */
export function MyProduct({ id }: { id: string }) {
  const [editing, setEditing] = useState(false);
  const product = useQuery({
    queryKey: ["detail", "seller-product", id],
    queryFn: ({ signal }) => api<{ data: StaffProduct }>(`/seller/products/${id}`, { signal }).then(({ data }) => data),
  });
  return (
    <>
      <Link href="/dashboard/seller/products" className="mb-5 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline">
        <ArrowLeft className="size-4" aria-hidden /> My products
      </Link>
      <Async query={product}>
        {(data) => (
          <>
            <PageHeader
              title={data.name}
              action={
                <>
                  {data.status === "approved" && !data.hidden && (
                    <Button asChild variant="outline">
                      <Link href={`/products/${data.slug}`}>See it in the shop</Link>
                    </Button>
                  )}
                  <Button onClick={() => setEditing(!editing)}>{editing ? "Stop editing" : data.status === "archived" ? "Edit and put back" : "Edit product"}</Button>
                </>
              }
            />
            {editing ? <ProductForm key={data.updatedAt} product={data} /> : <ProductSummary product={data} />}
          </>
        )}
      </Async>
    </>
  );
}
