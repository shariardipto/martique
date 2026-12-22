"use client";

import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import type { Auth } from "./server";

export const authClient = createAuthClient({
  plugins: [jwtClient(), inferAdditionalFields<Auth>()],
});

let saved: { token: string; expires: number } | null = null;
let pending: Promise<string | null> | null = null;

/** The short-lived token the API accepts. Reused until a minute before it expires. */
export async function getToken(): Promise<string | null> {
  if (saved && saved.expires - 60_000 > Date.now()) return saved.token;
  pending ??= authClient
    .token()
    .then(({ data }) => {
      if (!data?.token) return null;
      const payload = JSON.parse(atob(data.token.split(".")[1]!.replace(/-/g, "+").replace(/_/g, "/")));
      saved = { token: data.token, expires: payload.exp * 1000 };
      return data.token;
    })
    .catch(() => null)
    .finally(() => {
      pending = null;
    });
  return pending;
}

export const forgetToken = () => {
  saved = null;
};
