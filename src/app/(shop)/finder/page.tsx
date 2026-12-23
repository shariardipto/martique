import type { Metadata } from "next";
import { SingleObject } from "@/components/three/single-object";
import { Finder } from "@/features/finder/finder";

export const metadata: Metadata = {
  title: "Product finder",
  description: "Describe what you're making and our AI assistant picks products from the shop that fit.",
};

export default function FinderPage() {
  return (
    <section className="min-h-[80svh] night sky bg-stage pt-6 pb-20">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="grid items-center gap-4 sm:grid-cols-[1fr_16rem]">
          <div className="pt-6">
            <h1 className="text-4xl leading-[1.05] font-extrabold sm:text-6xl">What are you making?</h1>
            <p className="mt-4 mb-8 max-w-lg text-lg">
              Tell our AI assistant in your own words, in any language. It only suggests products that are really in the shop.
            </p>
          </div>
          <SingleObject kind="tiles" hue={195} className="hidden h-60 sm:block" />
        </div>
        <Finder recolour />
      </div>
    </section>
  );
}
