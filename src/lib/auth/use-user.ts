"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient, forgetToken } from "./client";
import type { Role } from "./server";

export function useUser() {
  const { data, isPending, refetch } = authClient.useSession();
  return {
    user: data ? { ...data.user, role: data.user.role as Role } : null,
    loading: isPending,
    refresh: refetch,
  };
}

export const dashboardOf = (role: Role) => `/dashboard/${role}`;

export function useLogout() {
  const router = useRouter();
  const queries = useQueryClient();
  return async () => {
    const { error } = await authClient.signOut();
    if (error) return void toast.error("We couldn't log you out. Please try again.");
    forgetToken();
    queries.clear();
    toast.success("You're logged out");
    router.push("/");
    router.refresh();
  };
}
