"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { SelectField, TextField } from "@/components/form/fields";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { huedStyle } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { formatDate, plural } from "@/lib/format";
import { showErrors } from "@/lib/forms";
import type { Category } from "@/lib/types";
import { useAction } from "../actions";
import { Async, PageHeader, Panel } from "../parts";

const objects = [
  { value: "browser", label: "Browser window" },
  { value: "tiles", label: "Interface tiles" },
  { value: "brackets", label: "Code brackets" },
  { value: "poster", label: "Folded poster" },
  { value: "frame", label: "Framed picture" },
  { value: "book", label: "Book" },
  { value: "slides", label: "Fan of slides" },
];

const categorySchema = z.object({
  name: z.string().trim().min(2, "Enter a name").max(40, "Use 40 characters or fewer"),
  description: z.string().trim().max(200, "Use 200 characters or fewer"),
  hue: z.number().min(0).max(359),
  object: z.enum(["browser", "tiles", "brackets", "poster", "frame", "book", "slides"]),
});

export const useAdminCategories = () =>
  useQuery({
    queryKey: ["list", "admin-categories"],
    queryFn: ({ signal }) => api<{ data: Category[] }>("/admin/categories", { signal }).then(({ data }) => data),
  });

function CategoryDialog({ category, children }: { category?: Category; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const save = useAction(category ? "Category saved" : "Category added", () => setOpen(false));
  const form = useForm<z.infer<typeof categorySchema>>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: category?.name ?? "", description: category?.description ?? "", hue: category?.hue ?? 195, object: category?.object ?? "poster" },
  });
  const hue = useWatch({ control: form.control, name: "hue" });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-extrabold">{category ? "Edit category" : "Add category"}</DialogTitle>
          <DialogDescription>The colour is used across the whole site when someone opens this category.</DialogDescription>
        </DialogHeader>
        <form
          noValidate
          className="grid gap-5"
          onSubmit={form.handleSubmit((body) =>
            save
              .mutateAsync({ path: `/admin/categories${category ? `/${category.id}` : ""}`, method: category ? "PATCH" : "POST", body })
              .catch((error) => showErrors(form, error)),
          )}
        >
          <TextField form={form} name="name" label="Name" />
          <TextField form={form} name="description" label="Description" optional />
          <SelectField form={form} name="object" label="3D object" options={objects} />
          <div style={huedStyle(hue)} className="hued">
            <Label htmlFor="category-hue" className="mb-2 font-semibold">
              Colour
            </Label>
            <div className="mb-3 flex h-14 overflow-hidden rounded-md">
              <span className="flex-[2] bg-stage" />
              <span className="flex-1 bg-brand" />
              <span className="flex-1 bg-soft" />
            </div>
            <input
              id="category-hue"
              type="range"
              min={0}
              max={359}
              className="w-full accent-brand"
              {...form.register("hue", { valueAsNumber: true })}
            />
          </div>
          <Button type="submit" disabled={save.isPending}>
            {save.isPending && <Loader2 className="animate-spin" />} {category ? "Save category" : "Add category"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ActiveButton({ path, active, name }: { path: string; active: boolean; name: string }) {
  const change = useAction(active ? `${name} is off` : `${name} is on`);
  return (
    <Button size="sm" variant="ghost" disabled={change.isPending} onClick={() => change.mutate({ path, body: { active: !active } })}>
      {active ? "Turn off" : "Turn on"}
    </Button>
  );
}

export function Categories() {
  const query = useAdminCategories();
  return (
    <>
      <PageHeader
        title="Categories"
        text="Sellers can only choose categories that are on. Turning one off doesn't remove products already in it."
        action={
          <CategoryDialog>
            <Button>Add category</Button>
          </CategoryDialog>
        }
      />
      <Async query={query}>
        {(categories) => (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => (
              <li key={category.id} style={huedStyle(category.hue)} className="hued flex flex-col overflow-hidden rounded-xl bg-surface shadow-[0_0_0_1px_var(--line)]">
                <div className="flex h-16 items-start justify-end bg-stage p-3">
                  <StatusBadge status={category.active ? "active" : "inactive"} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-xl font-bold">{category.name}</h2>
                  <p className="mt-1 text-dim">{category.description}</p>
                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <span className="mr-auto">{plural(category.productCount, "product")}</span>
                    <CategoryDialog category={category}>
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </CategoryDialog>
                    <ActiveButton path={`/admin/categories/${category.id}`} active={category.active} name={category.name} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Async>
    </>
  );
}

interface Coupon {
  code: string;
  percent: number;
  expiresAt: string;
  usageLimit: number;
  usedCount: number;
  active: boolean;
  category: string;
}

const couponSchema = z.object({
  code: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{4,20}$/, "Use 4 to 20 letters and numbers"),
  categoryId: z.string().min(1, "Choose a category"),
  percent: z.number("Enter a number").int().min(5, "The lowest discount is 5%").max(50, "The highest discount is 50%"),
  usageLimit: z.number("Enter a number").int().min(1, "Use at least 1").max(100_000),
  expiresAt: z.string().min(1, "Choose a date").refine((date) => new Date(`${date}T23:59:59`) > new Date(), "Choose a date in the future"),
});

function CouponDialog() {
  const [open, setOpen] = useState(false);
  const { data: categories = [] } = useAdminCategories();
  const form = useForm<z.infer<typeof couponSchema>>({
    resolver: zodResolver(couponSchema),
    defaultValues: { code: "", categoryId: "", percent: 10, usageLimit: 100, expiresAt: "" },
  });
  const save = useAction("Coupon added", () => {
    setOpen(false);
    form.reset();
  });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add coupon</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-extrabold">Add coupon</DialogTitle>
          <DialogDescription>It works on one category, and each buyer can use it once.</DialogDescription>
        </DialogHeader>
        <form
          noValidate
          className="grid gap-5"
          onSubmit={form.handleSubmit(({ expiresAt, ...body }) =>
            save
              .mutateAsync({ path: "/admin/coupons", method: "POST", body: { ...body, expiresAt: new Date(`${expiresAt}T23:59:59`).toISOString() } })
              .catch((error) => showErrors(form, error)),
          )}
        >
          <TextField form={form} name="code" label="Code" className="[&_input]:uppercase" autoComplete="off" />
          <SelectField form={form} name="categoryId" label="Category" options={categories.map(({ id, name }) => ({ value: id, label: name }))} />
          <div className="grid grid-cols-2 gap-4">
            <TextField form={form} name="percent" label="Discount in %" type="number" min={5} max={50} />
            <TextField form={form} name="usageLimit" label="Total uses" type="number" min={1} />
          </div>
          <TextField form={form} name="expiresAt" label="Last day" type="date" />
          <Button type="submit" disabled={save.isPending}>
            {save.isPending && <Loader2 className="animate-spin" />} Add coupon
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function Coupons() {
  const query = useQuery({
    queryKey: ["list", "coupons"],
    queryFn: ({ signal }) => api<{ data: Coupon[] }>("/admin/coupons", { signal }).then(({ data }) => data),
  });
  return (
    <>
      <PageHeader title="Coupons" text="Checked by the server at checkout: category, date, total uses and once per buyer." action={<CouponDialog />} />
      <Async query={query}>
        {(coupons) =>
          coupons.length ? (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {coupons.map((coupon) => (
                <li key={coupon.code}>
                  <Panel>
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-display text-2xl font-extrabold break-all">{coupon.code}</p>
                      <StatusBadge status={coupon.active ? "active" : "inactive"} />
                    </div>
                    <p className="mt-1 text-lg">
                      {coupon.percent}% off {coupon.category}
                    </p>
                    <div className="mt-4 h-2.5 rounded-full bg-soft">
                      <div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (coupon.usedCount / coupon.usageLimit) * 100)}%` }} />
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-3 text-sm text-dim">
                      <span>
                        {coupon.usedCount} of {coupon.usageLimit} used, ends {formatDate(coupon.expiresAt)}
                      </span>
                      <ActiveButton path={`/admin/coupons/${coupon.code}`} active={coupon.active} name={coupon.code} />
                    </div>
                  </Panel>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState className="bg-surface" title="No coupons yet" text="Add one to give a category a discount for a while." />
          )
        }
      </Async>
    </>
  );
}
