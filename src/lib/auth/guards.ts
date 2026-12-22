import "server-only";
import { redirect } from "next/navigation";
import { getUser, type Role } from "./server";

/** Checked on the server, so a page never appears before the login is known. Reloading keeps you where you are. */
export async function requireRole(roles: Role[], path: string) {
  const user = await getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(path)}`);
  if (!roles.includes(user.role)) redirect("/unauthorized");
  return user;
}

/** Buyers and sellers can shop. Admins only manage. */
export const requireShopper = (path: string) => requireRole(["buyer", "seller"], path);
