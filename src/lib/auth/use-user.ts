"use client";

import { toast } from "sonner";
import { leaveFor } from "@/lib/leave";
import { authClient, forgetToken } from "./client";
import type { Role } from "./server";

/** Also read in app/layout.tsx. */
const VISITOR = "martique:visitor";

export function useUser() {
  const { data, isPending, refetch } = authClient.useSession();
  return {
    user: data ? { ...data.user, role: data.user.role as Role } : null,
    loading: isPending,
    refresh: refetch,
  };
}

/** For the next visit: the menu can show the right buttons at once, before the login is checked (see `.for-member` in globals.css). It decides nothing else. */
export function rememberVisitor(role?: Role) {
  document.documentElement.dataset.visitor = role ?? "guest";
  try {
    if (role) localStorage.setItem(VISITOR, role);
    else localStorage.removeItem(VISITOR);
  } catch {
    // Without storage the menu shows the buttons for guests first.
  }
}

export const dashboardOf = (role: Role) => `/dashboard/${role}`;

export function useLogout() {
  return async () => {
    const { error } = await authClient.signOut();
    if (error) return void toast.error("We couldn't log you out. Please try again.");
    forgetToken();
    rememberVisitor();
    leaveFor("/", "You're logged out");
  };
}
