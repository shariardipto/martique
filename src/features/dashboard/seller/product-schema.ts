import { z } from "zod";

const dollars = z.number("Enter a price").min(1, "The lowest price is $1").max(10_000, "The highest price is $10,000");
const link = z.union([z.literal(""), z.url("Enter a full link, starting with https://").startsWith("https://", "The link must start with https://")]);

/** What a product needs before it can go to an admin. */
export const productSchema = z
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
export type ProductValues = z.infer<typeof productSchema>;

/** "a, b, a" as a list without doubles. */
export const wordsOf = (text: string) => [...new Set(text.split(",").map((word) => word.trim()).filter(Boolean))];
