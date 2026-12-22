import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/parts";
import { ProfilePanels } from "@/features/dashboard/profile-form";

export const metadata: Metadata = { title: "Profile" };

export default function Page() {
  return (
    <>
      <PageHeader title="Profile" text="Your details as an admin of Martique." />
      <ProfilePanels />
    </>
  );
}
