"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useForm, useWatch, type Control } from "react-hook-form";
import { toast } from "sonner";
import { Tube } from "@/components/art/people";
import { errorOf, SelectField, TextAreaField, TextField } from "@/components/form/fields";
import { ImageButton } from "@/components/form/image-button";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { messageOf, showErrors } from "@/lib/forms";
import type { Category, StaffProduct } from "@/lib/types";
import { hueFromImage } from "@/theme/color";
import { Panel } from "../parts";
import { useUnsaved } from "../use-unsaved";
import { FileField } from "./file-field";
import { Checklist, Payout, ProductPreview } from "./product-preview";
import { productSchema, wordsOf, type ProductValues as Values } from "./product-schema";

/** A place on the page the checklist can jump to, below the bar at the top. */
const Part = ({ id, children }: { id: string; children: ReactNode }) => (
  <div id={id} className="scroll-mt-22">
    {children}
  </div>
);

/** How long a text is, while it is typed. */
function Length({ control, name, least, most }: { control: Control<Values>; name: "shortDescription" | "description"; least: number; most: number }) {
  const { length } = useWatch({ control, name }).trim();
  return (
    <span className="shrink-0 tabular-nums">
      {length < least ? `${length} of at least ${least}` : `${length.toLocaleString("en")} of ${most.toLocaleString("en")}`}
    </span>
  );
}

/** Used for a new product and for changes to an existing one. */
export function ProductForm({ product, onChanged }: { product?: StaffProduct; onChanged?: (changed: boolean) => void }) {
  const router = useRouter();
  const queries = useQueryClient();
  const [hue, setHue] = useState<number | null>(product?.hue ?? null);
  const [fileType, setFileType] = useState(product?.file.type ?? "ZIP");
  const [drafting, setDrafting] = useState(false);
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api<{ data: Category[] }>("/categories", { guest: true }).then(({ data }) => data),
  });
  const form = useForm<Values>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name ?? "",
      categoryId: product?.categoryId ?? "",
      shortDescription: product?.shortDescription ?? "",
      description: product?.description ?? "",
      thumbnail: product?.thumbnail ?? "",
      previews: product?.previews ?? [],
      // The API never tells anyone where the file is kept, so an edit starts with a stand-in.
      storageKey: product ? "current" : "",
      price: product ? product.priceUsd / 100 : (null as unknown as number),
      discount: product?.discountUsd ? product.discountUsd / 100 : null,
      tags: product?.tags.join(", ") ?? "",
      software: product?.software.join(", ") ?? "",
      demoUrl: product?.demoUrl ?? "",
      version: "",
      updateNote: "",
    },
  });
  const { thumbnail = "", previews = [] } = useWatch({ control: form.control });
  const { isSubmitting, isDirty } = form.formState;
  useUnsaved(isDirty);
  useEffect(() => onChanged?.(isDirty), [onChanged, isDirty]);
  const set = <K extends keyof Values>(name: K, value: Values[K]) =>
    form.setValue(name as never, value as never, { shouldDirty: true, shouldValidate: form.formState.isSubmitted });

  const submit = form.handleSubmit(
    async ({ price, discount, tags, software, storageKey, version, updateNote, ...rest }) => {
      const body = {
        ...rest,
        priceUsd: Math.round(price * 100),
        discountUsd: discount === null ? null : Math.round(discount * 100),
        tags: wordsOf(tags).slice(0, 10),
        software: wordsOf(software).slice(0, 8),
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
        form.reset(form.getValues());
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
    <form onSubmit={submit} noValidate className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
      <div className="grid min-w-0 gap-6">
        <Part id="what-it-is">
          <Panel title="What it is">
            <div className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField form={form} name="name" label="Product name" maxLength={80} />
                <SelectField form={form} name="categoryId" label="Category" options={categories.map(({ id, name }) => ({ value: id, label: name }))} />
              </div>
              <div className="night relative flex flex-wrap items-center gap-x-5 gap-y-3 overflow-hidden rounded-lg border-[3px] border-char bg-stage p-4 sm:pl-36">
                <Tube className="absolute -bottom-3 left-2 w-32 max-sm:hidden" />
                <p className="min-w-52 flex-1 text-[0.95rem]">Write a few facts in the boxes below, and Tube turns them into a clear listing.</p>
                <Button type="button" disabled={drafting} onClick={draft}>
                  {drafting ? <Loader2 className="animate-spin" /> : <Sparkles />}
                  {drafting ? "Writing" : "Improve my text"}
                </Button>
              </div>
              <TextField
                form={form}
                name="shortDescription"
                label="Short description"
                maxLength={160}
                hint={
                  <span className="flex justify-between gap-4">
                    One sentence that says what it does.
                    <Length control={form.control} name="shortDescription" least={20} most={160} />
                  </span>
                }
              />
              <TextAreaField
                form={form}
                name="description"
                label="Full description"
                style={{ minHeight: "13rem" }}
                hint={
                  <span className="flex justify-between gap-4">
                    What it is, who it&apos;s for, and exactly what&apos;s in the file.
                    <Length control={form.control} name="description" least={80} most={5000} />
                  </span>
                }
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField form={form} name="tags" label="Tags" placeholder="portfolio, dark mode" hint="Up to 10, with commas between them." />
                <TextField form={form} name="software" label="Works with" optional placeholder="Figma, HTML" hint="Up to 8, with commas between them." />
              </div>
              <TextField form={form} name="demoUrl" label="Live demo link" type="url" optional placeholder="https://" />
            </div>
          </Panel>
        </Part>

        <Part id="pictures">
          <Panel title="Pictures">
            <div className="grid gap-x-8 gap-y-7 md:grid-cols-[1fr_1.25fr]">
              <div>
                <p className="mb-2 text-[0.95rem] font-semibold">Thumbnail</p>
                <div className="relative mb-4 grid aspect-[4/3] place-items-center overflow-hidden rounded-lg border-[3px] border-outline bg-soft">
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
              </div>
              <div>
                <p className="mb-2 flex justify-between gap-4 text-[0.95rem] font-semibold">
                  Preview images <span className="font-normal text-dim tabular-nums">{previews.length} of 6</span>
                </p>
                <ul className="mb-4 grid grid-cols-3 gap-3">
                  {previews.map((src, index) => (
                    <li key={src} className="relative aspect-[4/3]">
                      <Image src={src} alt={`Preview ${index + 1}`} fill sizes="180px" className="rounded-md border-[2.5px] border-outline object-cover" />
                      <button
                        type="button"
                        aria-label={`Remove preview ${index + 1}`}
                        onClick={() => set("previews", form.getValues("previews").filter((item) => item !== src))}
                        className="absolute -top-2.5 -right-2.5 grid size-8 place-items-center rounded-full border-[2.5px] border-outline bg-[#fffaf0] transition-transform hover:scale-110"
                      >
                        <X className="size-4" strokeWidth={3} />
                      </button>
                    </li>
                  ))}
                  {Array.from({ length: 6 - previews.length }, (_, i) => (
                    <li key={i} aria-hidden className="grid aspect-[4/3] place-items-center rounded-md border-[2.5px] border-dashed border-char/30 font-semibold text-char/45">
                      {previews.length + i + 1}
                    </li>
                  ))}
                </ul>
                <ImageButton label="Add previews" multiple disabled={previews.length >= 6} onUploaded={(url) => set("previews", [...form.getValues("previews"), url].slice(0, 6))} />
                {note("previews")}
              </div>
            </div>
          </Panel>
        </Part>

        <Part id="the-file">
          <Panel title="The file">
            <FileField
              current={product && { name: product.fileName, type: product.file.type, size: product.file.size }}
              error={errorOf(form, "storageKey")}
              onUploaded={(key, type) => {
                set("storageKey", key);
                setFileType(type);
              }}
            />
            <p className="mt-4 text-sm text-dim">Stored privately. Only people who paid can download it, through a link that works for one minute.</p>
            {product && (
              <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_2.5fr]">
                <TextField form={form} name="version" label="Version" optional placeholder="1.2" />
                <TextField form={form} name="updateNote" label="What's new" optional placeholder="Buyers see this next to their download" />
              </div>
            )}
          </Panel>
        </Part>

        <Part id="price">
          <Panel title="Price">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField form={form} name="price" label="Regular price (US dollars)" type="number" min={1} step="0.01" inputMode="decimal" />
              <TextField form={form} name="discount" label="Discount price" type="number" min={1} step="0.01" inputMode="decimal" optional hint="Buyers in Bangladesh see both prices in taka." />
            </div>
            <Payout control={form.control} />
          </Panel>
        </Part>
      </div>

      <div className="flex min-w-0 flex-col gap-8 xl:h-full">
        <ProductPreview control={form.control} hue={hue} categories={categories} fileType={fileType} />
        <div className="grid gap-5 xl:sticky xl:top-20">
          <Checklist control={form.control} title={product ? "Ready to save?" : "Ready to send?"} />
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" />}
            {product ? "Save changes" : "Send for approval"}
          </Button>
          {product?.status === "approved" && (
            <p className="text-sm text-dim">Changing the text, pictures or file sends the product back for approval. Changing only the price doesn&apos;t.</p>
          )}
        </div>
      </div>
    </form>
  );
}
