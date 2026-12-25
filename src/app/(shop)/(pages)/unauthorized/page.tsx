import type { Metadata } from "next";
import Link from "next/link";
import { BitAtRope } from "@/components/art/notices";
import { NoticePage } from "@/components/shared/notice-page";
import { Button } from "@/components/ui/button";
import { getUser } from "@/lib/auth/server";

export const metadata: Metadata = { title: "No access", robots: { index: false } };

const whose = { buyer: "a buyer account", seller: "a seller account", admin: "an admin account" };

export default async function Unauthorized() {
  const user = await getUser();
  return (
    <NoticePage
      art={<BitAtRope />}
      title="This room isn't yours"
      text={
        user
          ? `You're logged in as ${user.email}. That is ${whose[user.role]}, and this page is for another kind of account.`
          : "This page is only for some accounts. Log in with the right one to open it."
      }
    >
      <Button asChild>
        <Link href={user ? "/dashboard" : "/login"}>{user ? "Your dashboard" : "Log in"}</Link>
      </Button>
      <Button asChild variant="outline">
        <Link href="/">Go home</Link>
      </Button>
    </NoticePage>
  );
}
