"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth/guards";

/** Shows a change on the home page right away. By itself the page asks for news once a minute. */
export async function refreshHome() {
  await requireRole(["admin"], "/dashboard/admin/creators");
  revalidatePath("/");
}
