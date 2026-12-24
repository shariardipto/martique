import { Check, X } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SAND } from "@/components/art/kit";
import { Glow } from "@/components/art/people";
import { Edge } from "@/components/art/scenery";
import { PageSky } from "@/components/shared/page-sky";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Contents } from "./contents";

const pages = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export interface Part {
  id: string;
  title: string;
  text: ReactNode;
}

interface PolicyPageProps {
  href: (typeof pages)[number]["href"];
  title: string;
  intro: string;
  updated: string;
  art: ReactNode;
  /** The short version, on a band of this colour. */
  color: string;
  children: ReactNode;
  parts: Part[];
}

/** The privacy page and the terms: the short version with something to play with, and then every word of it. */
export function PolicyPage({ href, title, intro, updated, art, color, children, parts }: PolicyPageProps) {
  const other = pages.find((page) => page.href !== href)!;
  return (
    <>
      <PageSky title={title} art={art} artOnPhones className="lg:grid-cols-[1fr_24rem] xl:grid-cols-[1fr_28rem]" under={color}>
        <p className="mt-5 max-w-xl text-lg font-medium text-balance max-lg:mx-auto sm:text-xl">{intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 max-lg:justify-center lg:mb-6">
          <nav aria-label="Legal pages" className="flex rounded-full border-[2.5px] border-char bg-[#fffaf0] p-1 text-char">
            {pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                aria-current={page.href === href ? "page" : undefined}
                className="flex h-10 items-center rounded-full border-[2.5px] border-transparent px-5 font-bold transition-colors hover:bg-char/8 aria-[current=page]:border-char aria-[current=page]:bg-pop"
              >
                {page.label}
              </Link>
            ))}
          </nav>
          <p className="font-medium">Updated {updated}</p>
        </div>
      </PageSky>

      <section style={{ background: color }} className="day relative overflow-x-clip">
        <div className={cn(container, "relative pt-8 sm:pt-10")}>{children}</div>
        <Edge under={SAND} className="-mb-px sm:h-28 lg:h-[9vw]" />
      </section>

      <section className={cn(container, "pt-8 pb-16 lg:grid lg:grid-cols-[19rem_1fr] lg:gap-x-14 lg:pt-12 lg:pb-24 xl:gap-x-20")}>
        <h2 className="text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.035em] lg:col-start-2 lg:mb-10">Every word of it</h2>
        <Contents parts={parts.map(({ id, title }) => ({ id, title }))} />
        <div className="max-w-[46rem] max-lg:mx-auto max-lg:mt-8">
          {parts.map(({ id, title, text }, i) => (
            <article
              key={id}
              id={id}
              className="scroll-mt-32 border-b-[3px] border-dotted border-char/25 pb-8 not-first:pt-8 sm:pb-9 sm:not-first:pt-9 lg:scroll-mt-20"
            >
              <div className="flex items-center gap-3.5 sm:gap-5">
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border-[2.5px] border-outline bg-pop font-groovy text-xl leading-none sm:size-13 sm:text-2xl">
                  {i + 1}
                </span>
                <h3 className="text-2xl leading-tight font-extrabold tracking-tight sm:text-[1.75rem]">{title}</h3>
              </div>
              <div className="mt-4 grid gap-4 text-[1.0625rem] leading-relaxed text-pretty sm:mt-2 sm:pl-18 sm:text-lg sm:leading-relaxed">{text}</div>
            </article>
          ))}
          <div className="sticker relative mt-12 grid items-center gap-x-6 gap-y-5 rounded-3xl bg-soft p-6 sm:grid-cols-[8.5rem_1fr] sm:p-8">
            <Glow className="mx-auto w-28 sm:-mt-16 sm:w-full" />
            <div className="max-sm:text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">Rather ask a person?</h2>
              <p className="mt-2 text-lg text-balance">
                Write to <Mail />, or send us a letter. We answer within one working day.
              </p>
              <div className="mt-5 flex flex-wrap gap-3.5 max-sm:justify-center">
                <Button asChild size="lg">
                  <Link href="/contact">Ask us</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href={other.href}>{other.href === "/terms" ? "Read the terms" : "Read about privacy"}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- What the texts are made of ---------- */

export const Mail = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold break-words underline underline-offset-4">
    {CONTACT_EMAIL}
  </a>
);

const signs = {
  dot: <span className="mt-[0.58em] block size-2.5 rounded-full border-2 border-outline bg-pop" />,
  yes: (
    <span className="mt-0.5 grid size-6.5 place-items-center rounded-full border-[2.5px] border-outline bg-[#b9d14a]">
      <Check className="size-3.5 stroke-4" />
    </span>
  ),
  no: (
    <span className="mt-0.5 grid size-6.5 place-items-center rounded-full border-[2.5px] border-outline bg-[#ff8a78]">
      <X className="size-3.5 stroke-4" />
    </span>
  ),
};

export const List = ({ items, sign = "dot" }: { items: ReactNode[]; sign?: keyof typeof signs }) => (
  <ul className="grid gap-2.5">
    {items.map((item, i) => (
      <li key={i} className="grid grid-cols-[auto_1fr] gap-x-3">
        <span aria-hidden>{signs[sign]}</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
