import type { Metadata } from "next";
import Link from "next/link";
import { ProductArt } from "@/components/art/objects";
import { PencilRocket } from "@/components/art/people";
import { PageSky } from "@/components/shared/page-sky";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import { publicList } from "@/lib/api";
import type { Category } from "@/lib/types";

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
      <PageSky title="Digital work deserves a proper shop window" art={<PencilRocket className="mb-20 w-full motion-safe:animate-[bob_6s_ease-in-out_infinite]" />}>
        <p className="mt-5 max-w-xl text-lg font-medium">
          A template or a pattern takes weeks to make, then gets sold as a tiny picture in an endless grid. Martique gives each one its own box, in
          its own colour, with the facts on the label.
        </p>
      </PageSky>
      <Section title="What we believe">
        <ul className="grid gap-8 md:grid-cols-3">
          {beliefs.map(({ title, text }) => (
            <li key={title} className="sticker rounded-2xl bg-surface p-7">
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-dim">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
      {categories.length > 0 && (
        <Section tinted title="What's on the shelves" text="Every shelf has its own colour. You'll see the whole site change when you open one.">
          <ul className="flex flex-wrap justify-center gap-5 *:w-full sm:*:w-[calc(50%-0.7rem)] lg:*:w-[calc(25%-1rem)]">
            {categories.map((category) => (
              <li key={category.slug} style={huedStyle(category.hue)} className="hued sticker group relative grid grid-cols-[6.5rem_1fr] content-center items-center gap-x-4 rounded-2xl bg-linear-to-br sm:flex sm:min-h-40 sm:flex-col sm:items-stretch from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.8_0.14_var(--h))] p-5 transition-transform hover:-translate-y-1">
                <ProductArt kind={category.object} className="row-span-2 w-full transition-transform group-hover:-rotate-3 sm:mx-auto sm:mb-4 sm:w-32" />
                <h3 className="self-end text-xl font-bold sm:self-auto">
                  <Link href={`/explore?category=${category.slug}`} className="after:absolute after:inset-0">
                    {category.name}
                  </Link>
                </h3>
                <p className="mt-1 self-start leading-snug sm:self-auto sm:leading-normal">{category.description}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section title="Built in Dhaka, open to everyone" text="Buyers in Bangladesh pay in taka with the methods they already use. Everyone else pays in dollars. The shelves are the same.">
        <div className="flex flex-wrap justify-center gap-4">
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
