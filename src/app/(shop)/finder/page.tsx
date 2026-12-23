import type { Metadata } from "next";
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
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-6 sm:px-8">
        <Finder recolour>
          <h1 className="text-[clamp(2.7rem,5.4vw,4.8rem)] leading-[0.98]">What are you making?</h1>
          <p className="mt-4 max-w-lg text-lg">Tell our AI assistant about it. It only suggests products that are really in the shop.</p>
        </Finder>
      </div>
    </section>
  );
}
