"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { errorOf, SelectField, TextAreaField, TextField } from "@/components/form/fields";
import { ImageButton } from "@/components/form/image-button";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { messageOf, showErrors } from "@/lib/forms";
import type { Category, StaffProduct } from "@/lib/types";
import { hueFromImage } from "@/theme/color";
import { Panel } from "../parts";
import { FileField } from "./file-field";

const dollars = z.number("Enter a price").min(1, "The lowest price is $1").max(10_000, "The highest price is $10,000");
const link = z.union([z.literal(""), z.url("Enter a full link, starting with https://").startsWith("https://", "The link must start with https://")]);

const schema = z
  .object({
    name: z.string().trim().min(4, "Use at least 4 characters").max(80, "Use 80 characters or fewer"),
    categoryId: z.string().min(1, "Choose a category"),
    shortDescription: z.string().trim().min(20, "Use at least 20 characters").max(160, "Use 160 characters or fewer"),
    description: z.string().trim().min(80, "Use at least 80 characters").max(5000, "Use 5,000 characters or fewer"),
    thumbnail: z.string().min(1, "Add a thumbnail"),
    previews: z.array(z.string()).min(1, "Add at least one preview image").max(6, "Add up to 6 preview images"),
    storageKey: z.string().min(1, "Upload the product file"),
    price: dollars,
    discount: dollars.nullable(),
    tags: z.string().trim().min(2, "Add at least one tag"),
    software: z.string().trim(),
    demoUrl: link,
    version: z.string().trim().max(20),
    updateNote: z.string().trim().max(300).refine((note) => !note || note.length >= 5, "Use at least 5 characters"),
  })
  .refine(({ price, discount }) => discount === null || discount < price, {
    message: "The discount price must be lower than the regular price",
    path: ["discount"],
  });
type Values = z.infer<typeof schema>;

const list = (text: string) => [...new Set(text.split(",").map((word) => word.trim()).filter(Boolean))];

/** Used for a new product and for changes to an existing one. */
export function ProductForm({ product }: { product?: StaffProduct }) {
  const router = useRouter();
  const queries = useQueryClient();
  const [hue, setHue] = useState<number | null>(product?.hue ?? null);
  const [drafting, setDrafting] = useState(false);
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api<{ data: Category[] }>("/categories", { guest: true }).then(({ data }) => data),
  });
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: product?.name ?? "",
      categoryId: product?.categoryId ?? "",
      shortDescription: product?.shortDescription ?? "",
      description: product?.description ?? "",
      thumbnail: product?.thumbnail ?? "",
      previews: product?.previews ?? [],
      // The API never tells anyone where the file is kept, so an edit starts with a stand-in.
      storageKey: product ? "current" : "",
      price: product ? product.priceUsd / 100 : (undefined as unknown as number),
      discount: product?.discountUsd ? product.discountUsd / 100 : null,
      tags: product?.tags.join(", ") ?? "",
      software: product?.software.join(", ") ?? "",
      demoUrl: product?.demoUrl ?? "",
      version: "",
      updateNote: "",
    },
  });
  const { thumbnail = "", previews = [] } = useWatch({ control: form.control });
  const { isSubmitting } = form.formState;
  const set = <K extends keyof Values>(name: K, value: Values[K]) =>
    form.setValue(name as never, value as never, { shouldDirty: true, shouldValidate: form.formState.isSubmitted });

  const submit = form.handleSubmit(
    async ({ price, discount, tags, software, storageKey, version, updateNote, ...rest }) => {
      const body = {
        ...rest,
        priceUsd: Math.round(price * 100),
        discountUsd: discount === null ? null : Math.round(discount * 100),
        tags: list(tags).slice(0, 10),
        software: list(software).slice(0, 8),
        hue,
        ...(storageKey !== "current" && { storageKey }),
        ...(updateNote && { updateNote, ...(version && { version }) }),
      };
      try {
        const { data } = await api<{ data: StaffProduct }>(product ? `/seller/products/${product.id}` : "/seller/products", {
          method: product ? "PATCH" : "POST",
          body,
        });
        toast.success(product ? "Product saved" : "Product sent for approval", {
          description: data.status === "pending" ? "An admin will check it before it goes on sale." : undefined,
        });
        await Promise.all(["list", "stats", "detail"].map((key) => queries.invalidateQueries({ queryKey: [key] })));
        router.push("/dashboard/seller/products");
      } catch (error) {
        showErrors(form, error);
      }
    },
    () => toast.error("Some fields need your attention."),
  );

  const draft = async () => {
    const { name, categoryId, description, tags } = form.getValues();
    setDrafting(true);
    try {
      const { data } = await api<{ data: { shortDescription: string; description: string; tags: string[] } }>("/ai/listing", {
        method: "POST",
        body: { name, category: categories.find(({ id }) => id === categoryId)?.name ?? "", notes: [description, tags].filter(Boolean).join("\nTags: ") },
      });
      set("shortDescription", data.shortDescription);
      set("description", data.description);
      if (data.tags.length) set("tags", data.tags.join(", "));
      toast.success("Draft ready", { description: "Check that every word is true before you send it." });
    } catch (error) {
      toast.error(messageOf(error));
    } finally {
      setDrafting(false);
    }
  };

  const note = (name: "thumbnail" | "previews") => {
    const message = errorOf(form, name);
    return message ? (
      <p role="alert" className="mt-2 text-sm font-medium text-danger">
        {message}
      </p>
    ) : null;
  };

  return (
    <form onSubmit={submit} noValidate className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
      <div className="grid gap-6">
        <Panel title="What it is">
          <div className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField form={form} name="name" label="Product name" />
              <SelectField form={form} name="categoryId" label="Category" options={categories.map(({ id, name }) => ({ value: id, label: name }))} />
            </div>
            <TextField form={form} name="shortDescription" label="Short description" maxLength={160} hint="One sentence for the product card." />
            <TextAreaField form={form} name="description" label="Full description" rows={9} hint="What it is, who it's for, and exactly what's in the file." />
            <div className="flex flex-wrap items-center gap-3 rounded-lg bg-soft p-4">
              <p className="min-w-52 flex-1 text-[0.95rem]">Write a few facts above, and the assistant turns them into a clear listing.</p>
              <Button type="button" variant="outline" disabled={drafting} onClick={draft}>
                {drafting ? <Loader2 className="animate-spin" /> : <Sparkles />}
                {drafting ? "Writing" : "Improve my text"}
              </Button>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField form={form} name="tags" label="Tags" placeholder="portfolio, responsive, dark" hint="Up to 10, with commas between them." />
              <TextField form={form} name="software" label="Works with" optional placeholder="Figma, HTML" hint="Up to 8, with commas between them." />
            </div>
            <TextField form={form} name="demoUrl" label="Live demo link" type="url" optional placeholder="https://" />
          </div>
        </Panel>
        <Panel title="The file">
          <FileField
            current={product && { name: product.fileName, type: product.file.type, size: product.file.size }}
            error={errorOf(form, "storageKey")}
            onUploaded={(key) => set("storageKey", key)}
          />
          <p className="mt-3 text-sm text-dim">Stored privately. Only people who paid can download it, through a link that works for one minute.</p>
          {product && (
            <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_2.5fr]">
              <TextField form={form} name="version" label="Version" optional placeholder="1.2" />
              <TextField form={form} name="updateNote" label="What's new" optional placeholder="Buyers see this next to their download" />
            </div>
          )}
        </Panel>
      </div>

      <div className="grid gap-6 xl:sticky xl:top-24">
        <Panel title="Pictures">
          <Label className="mb-2 font-semibold">Thumbnail</Label>
          <div className="relative mb-3 grid aspect-[4/3] place-items-center overflow-hidden rounded-lg bg-soft">
            {thumbnail ? <Image src={thumbnail} alt="Thumbnail" fill sizes="420px" className="object-cover" /> : <p className="text-dim">4 by 3 works best</p>}
          </div>
          <ImageButton
            label={thumbnail ? "Change thumbnail" : "Upload thumbnail"}
            onUploaded={async (url, file) => {
              set("thumbnail", url);
              // The product page takes its colour from this picture. A grey picture uses the category colour.
              setHue(await hueFromImage(file).catch(() => null));
            }}
          />
          {note("thumbnail")}
          <Label className="mt-6 mb-2 font-semibold">Preview images</Label>
          {previews.length > 0 && (
            <ul className="mb-3 grid grid-cols-3 gap-2">
              {previews.map((src) => (
                <li key={src} className="relative aspect-[4/3]">
                  <Image src={src} alt="" fill sizes="140px" className="rounded-md object-cover" />
                  <button
                    type="button"
                    aria-label="Remove this preview"
                    onClick={() => set("previews", form.getValues("previews").filter((item) => item !== src))}
                    className="absolute -top-1.5 -right-1.5 grid size-6 place-items-center rounded-full bg-ink text-surface"
                  >
                    <X className="size-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <ImageButton label="Add previews" multiple disabled={previews.length >= 6} onUploaded={(url) => set("previews", [...form.getValues("previews"), url].slice(0, 6))} />
          {note("previews")}
        </Panel>
        <Panel title="Price">
          <div className="grid gap-5">
            <TextField form={form} name="price" label="Regular price (US dollars)" type="number" min={1} step="0.01" inputMode="decimal" />
            <TextField form={form} name="discount" label="Discount price" type="number" min={1} step="0.01" inputMode="decimal" optional hint="Buyers in Bangladesh see both prices in taka." />
          </div>
        </Panel>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          {product ? "Save changes" : "Send for approval"}
        </Button>
        {product?.status === "approved" && (
          <p className="text-sm text-dim">Changing the text, pictures or file sends the product back for approval. Changing only the price doesn&apos;t.</p>
        )}
      </div>
    </form>
  );
}
