import type { Metadata } from "next";
import { Tube } from "@/components/art/people";
import { SideStars } from "@/components/art/scenery";
import { Finder } from "@/features/finder/finder";

export const metadata: Metadata = {
  title: "Product finder",
  description: "Describe what you're making and our AI assistant picks products from the shop that fit.",
};

export default function FinderPage() {
  return (
    <section className="relative min-h-[80svh] overflow-hidden night bg-stage pt-6 pb-20">
      <SideStars />
      <div className="relative mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="grid items-center gap-4 sm:grid-cols-[1fr_20rem]">
          <div className="pt-6">
            <h1 className="text-[clamp(2.7rem,6vw,5rem)] leading-[0.98]">What are you making?</h1>
            <p className="mt-4 mb-8 max-w-lg text-lg">
              Tell our AI assistant in your own words, in any language. It only suggests products that are really in the shop.
            </p>
          </div>
          <Tube className="hidden w-full sm:block" />
        </div>
        <Finder recolour />
      </div>
    </section>
  );
}
