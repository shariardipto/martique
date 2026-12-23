"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { Copy, Loader2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { ProductArt } from "@/components/art/objects";
import { FullShelf, TicketWaves } from "@/components/art/office";
import { SelectField, TextField } from "@/components/form/fields";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { huedStyle } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { formatDate, plural } from "@/lib/format";
import { showErrors } from "@/lib/forms";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAction } from "../actions";
import { Async, PageHeader } from "../parts";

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
          <DialogTitle className="font-groovy text-2xl tracking-normal">{category ? "Edit category" : "Add category"}</DialogTitle>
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
          <SelectField form={form} name="object" label="Drawing" options={objects} />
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

/** Turns a category or a coupon on and off. */
function ActiveSwitch({ path, active, name }: { path: string; active: boolean; name: string }) {
  const change = useAction(active ? `${name} is off` : `${name} is on`);
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold">
      <Switch checked={change.isPending ? !active : active} disabled={change.isPending} aria-label={name} onCheckedChange={() => change.mutate({ path, body: { active: !active } })} />
      <span aria-hidden>{active ? "On" : "Off"}</span>
    </label>
  );
}

export function Categories() {
  const query = useAdminCategories();
  return (
    <>
      <PageHeader art={<FullShelf />}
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
          <ul className="grid gap-x-6 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => (
              <li key={category.id} style={huedStyle(category.hue)} className={cn("hued group flex flex-col overflow-hidden rounded-xl bg-surface sticker", !category.active && "*:first:grayscale")}>
                <div className="flex items-end justify-between border-b-[3px] border-outline bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.78_0.14_var(--h))] pt-5 pr-5 pl-7">
                  <ProductArt kind={category.object} className="-mb-0.5 h-26 w-auto origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:scale-108 group-hover:-rotate-3" />
                  <p className="mb-4 rounded-full border-[2.5px] border-outline bg-[#fffaf0] px-3 py-0.5 text-sm font-semibold">{plural(category.productCount, "product")}</p>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-groovy text-2xl leading-tight tracking-normal">{category.name}</h2>
                  <p className="mt-1.5 text-dim">{category.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                    <ActiveSwitch path={`/admin/categories/${category.id}`} active={category.active} name={category.name} />
                    <CategoryDialog category={category}>
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </CategoryDialog>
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
          <DialogTitle className="font-groovy text-2xl tracking-normal">Add coupon</DialogTitle>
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

/** A round bite out of the ticket, on the line where it's torn off. */
const Bite = ({ className }: { className: string }) => <span aria-hidden className={cn("absolute left-[7.5rem] size-6 -translate-x-1/2 rounded-full border-[3px] border-outline bg-paper", className)} />;

/** A coupon looks like the ticket a buyer puts into the till. */
function Ticket({ coupon }: { coupon: Coupon }) {
  const over = new Date(coupon.expiresAt) < new Date();
  const left = Math.max(0, coupon.usageLimit - coupon.usedCount);
  return (
    <article className={cn("relative flex h-full min-h-44 overflow-hidden rounded-xl bg-[#fffaf0] text-char sticker", (!coupon.active || over) && "*:first:grayscale")}>
      <div className="grid w-[7.5rem] shrink-0 place-items-center border-r-[3px] border-dashed border-outline bg-linear-to-br from-[#ffe6ac] to-[#ffc04f]">
        <p className="-rotate-90 text-center leading-none whitespace-nowrap">
          <span className="block font-groovy text-5xl">{coupon.percent}%</span>
          <span className="mt-1 block font-semibold">off</span>
        </p>
      </div>
      <Bite className="-top-3.5" />
      <Bite className="-bottom-3.5" />
      <div className="flex min-w-0 flex-1 flex-col p-4 pl-6 sm:p-5 sm:pl-7">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-groovy text-2xl leading-tight tracking-normal break-all">{coupon.code}</h2>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={`Copy ${coupon.code}`}
            title="Copy the code"
            className="-mt-1 -mr-1"
            onClick={() =>
              navigator.clipboard.writeText(coupon.code).then(
                () => toast.success(`${coupon.code} copied`),
                () => toast.error("The code couldn't be copied."),
              )
            }
          >
            <Copy />
          </Button>
        </div>
        <p className="font-medium">{coupon.category}</p>
        <div aria-hidden className="mt-4 h-3.5 overflow-hidden rounded-full border-[2.5px] border-outline bg-soft">
          <div className="h-full bg-pop" style={{ width: `${Math.min(100, (coupon.usedCount / coupon.usageLimit) * 100)}%` }} />
        </div>
        <p className="mt-1.5 text-sm text-dim">
          {coupon.usedCount} used, {left} left
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-4">
          <span className={cn("text-sm font-medium", over && "text-danger")}>
            {over ? "Ended" : "Until"} {formatDate(coupon.expiresAt)}
          </span>
          <ActiveSwitch path={`/admin/coupons/${coupon.code}`} active={coupon.active} name={coupon.code} />
        </div>
      </div>
    </article>
  );
}

export function Coupons() {
  const query = useQuery({
    queryKey: ["list", "coupons"],
    queryFn: ({ signal }) => api<{ data: Coupon[] }>("/admin/coupons", { signal }).then(({ data }) => data),
  });
  return (
    <>
      <PageHeader art={<TicketWaves />} title="Coupons" text="Checked by the server at checkout: category, date, total uses and once per buyer." action={<CouponDialog />} />
      <Async query={query}>
        {(coupons) =>
          coupons.length ? (
            <ul className="grid gap-x-7 gap-y-7 md:grid-cols-2 2xl:grid-cols-3">
              {coupons.map((coupon) => (
                <li key={coupon.code}>
                  <Ticket coupon={coupon} />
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
