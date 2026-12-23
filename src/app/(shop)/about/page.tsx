import type { Metadata } from "next";
import Link from "next/link";
import { SingleObject } from "@/components/three/single-object";
import { container, Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import { publicList } from "@/lib/api";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: "Why Martique exists, and how we choose what goes on the shelves.",
};

const beliefs = [
  { title: "Things you can judge", text: "File type, size, last update and real sales are on every product page, so you know what you're paying for." },
  { title: "Made by someone", text: "Every shop belongs to a creator with a name. We read each application and look at each product before it goes on sale." },
  { title: "A fair share", text: "Creators keep 90% of every sale. Our 10% pays for hosting, payments and the people who answer your emails." },
];

export default async function AboutPage() {
  const categories = await publicList<Category>("/categories");
  return (
    <>
      <section className="night sky bg-stage">
        <div className={cn(container, "grid items-center gap-6 py-10 lg:grid-cols-2")}>
          <div>
            <h1 className="text-4xl leading-[1.03] font-extrabold sm:text-6xl">Digital work deserves a proper shop window</h1>
            <p className="mt-5 max-w-xl text-lg">
              A template or a pattern takes weeks to make, then gets sold as a tiny picture in an endless grid. Martique puts each one on a stage
              of its own, in its own colour, with the facts next to it.
            </p>
          </div>
          <SingleObject kind="browser" hue={195} className="h-72 w-full sm:h-96" />
        </div>
      </section>
      <Section title="What we believe">
        <ul className="grid gap-8 md:grid-cols-3">
          {beliefs.map(({ title, text }) => (
            <li key={title} className="border-t-4 border-ink pt-5">
              <h3 className="text-2xl font-extrabold">{title}</h3>
              <p className="mt-2 text-dim">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
      {categories.length > 0 && (
        <Section tinted title="What's on the shelves" text="Every shelf has its own colour. You'll see the whole site change when you open one.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category.slug} style={huedStyle(category.hue)} className="hued relative flex min-h-40 flex-col rounded-xl border-2 border-outline bg-stage p-5 transition-transform hover:-translate-y-1">
                <h3 className="text-xl font-extrabold">
                  <Link href={`/explore?category=${category.slug}`} className="after:absolute after:inset-0">
                    {category.name}
                  </Link>
                </h3>
                <p className="mt-1">{category.description}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section title="Built in Dhaka, open to everyone" text="Buyers in Bangladesh pay in taka with the methods they already use. Everyone else pays in dollars. The shelves are the same.">
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/explore">Explore products</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/become-a-seller">Become a seller</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
