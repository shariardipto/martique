import { z } from "zod";
import { isAvatar } from "@/lib/avatars";

const imageUrl = z
  .url("Enter a full image link, starting with https://")
  .refine((value) => value.startsWith("https://"), "The image link must start with https://");

/** One of our avatars, an uploaded photo, or nothing. */
const picture = z.union([z.literal(""), z.string().refine(isAvatar), imageUrl]);

export const passwordRules = [
  { label: "6+ characters", test: (value: string) => value.length >= 6 },
  { label: "Uppercase", test: (value: string) => /[A-Z]/.test(value) },
  { label: "Lowercase", test: (value: string) => /[a-z]/.test(value) },
];

const name = z.string().trim().min(2, "Enter your name").max(60, "Use 60 characters or fewer");

const newPassword = z
  .string()
  .max(128, "Use 128 characters or fewer")
  .refine((value) => passwordRules.every((rule) => rule.test(value)), {
    message: "Use at least 6 characters with an uppercase and a lowercase letter",
  });

const email = z.email("Enter a valid email address").trim().toLowerCase();

export const registerSchema = z.object({
  name,
  email,
  image: picture.optional(),
  password: newPassword,
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});

export const forgotSchema = z.object({ email });
export const resetSchema = z.object({ password: newPassword });
/** The same as the login service calls it. */
export const newPasswordSchema = z.object({ newPassword });

export const profileSchema = z.object({
  name: name.optional(),
  image: picture.nullish(),
  phone: z
    .string()
    .trim()
    .regex(/^$|^[+\d][\d\s()-]{5,19}$/, "Enter a valid phone number")
    .nullish(),
  bio: z.string().trim().max(400, "Use 400 characters or fewer").nullish(),
});
