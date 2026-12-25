import type { Metadata } from "next";
import { CameraSmiles } from "@/components/art/office";
import { PageHeader } from "@/features/dashboard/parts";
import { ProfilePanels } from "@/features/dashboard/profile-form";

export const metadata: Metadata = { title: "Profile" };

export default function Page() {
  return (
    <>
      <PageHeader art={<CameraSmiles />} title="Profile" text="Your name and picture are shown next to your reviews." />
      <ProfilePanels />
    </>
  );
}
