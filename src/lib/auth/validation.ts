import { z } from "zod";

const imageUrl = z
  .url("Enter a full image link, starting with https://")
  .refine((value) => value.startsWith("https://"), "The image link must start with https://");

export const passwordRules = [
  { label: "At least 6 characters", test: (value: string) => value.length >= 6 },
  { label: "One uppercase letter", test: (value: string) => /[A-Z]/.test(value) },
  { label: "One lowercase letter", test: (value: string) => /[a-z]/.test(value) },
];

const name = z.string().trim().min(2, "Enter your name").max(60, "Use 60 characters or fewer");

export const registerSchema = z.object({
  name,
  email: z.email("Enter a valid email address").trim().toLowerCase(),
  image: z.union([z.literal(""), imageUrl]).optional(),
  password: z
    .string()
    .max(128, "Use 128 characters or fewer")
    .refine((value) => passwordRules.every((rule) => rule.test(value)), {
      message: "Use at least 6 characters with an uppercase and a lowercase letter",
    }),
});

export const loginSchema = z.object({
  email: z.email("Enter a valid email address").trim().toLowerCase(),
  password: z.string().min(1, "Enter your password"),
});

export const profileSchema = z.object({
  name: name.optional(),
  image: z.union([z.literal(""), imageUrl]).nullish(),
  phone: z
    .string()
    .trim()
    .regex(/^$|^[+\d][\d\s()-]{5,19}$/, "Enter a valid phone number")
    .nullish(),
  bio: z.string().trim().max(400, "Use 400 characters or fewer").nullish(),
});
