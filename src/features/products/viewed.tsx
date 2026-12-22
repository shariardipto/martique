"use client";

import { useEffect } from "react";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";

/** Remembers the visit for the "recently viewed" list. Fails silently, because nobody is waiting for it. */
export function Viewed({ id }: { id: string }) {
  const { user } = useUser();
  const role = user?.role;
  useEffect(() => {
    if (role && role !== "admin") api(`/me/viewed/${id}`, { method: "POST" }).catch(() => undefined);
  }, [id, role]);
  return null;
}
