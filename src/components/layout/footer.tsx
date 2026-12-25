import { ArrowUp } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Crew, Lawn } from "@/components/art/crew";
import { SAND, Star } from "@/components/art/kit";
import { Edge, SideStars } from "@/components/art/scenery";
import { LogoMark } from "@/components/brand/logo";
import { SocialIcon } from "@/components/brand/social-icons";
import { container } from "@/components/shared/section";
import { assetTypes } from "@/lib/catalog";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const marketplace = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore Products" },
  { href: "/compare", label: "Compare Products" },
  { href: "/become-a-seller", label: "Become a Seller" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const social = [
  { name: "Instagram", href: "https://www.instagram.com/", color: "bg-[#fffaf0]" },
  { name: "Facebook", href: "https://www.facebook.com/the.martique/", color: "bg-[#aaa6d6]" },
  { name: "GitHub", href: "https://github.com/shariardipto/martique", color: "bg-[#ffb07c]" },
] as const;

/** A star turns up in front of the link you point at. A shelf also gives its colour to the name below (see art/crew.tsx). */
const FooterLink = ({ href, hue, children }: { href: string; hue?: number; children: ReactNode }) => (
  <li>
    <Link href={href} data-hue={hue} className="group/link relative inline-flex items-center rounded-sm py-1.5 font-medium">
      <svg
        viewBox="-15 -15 30 30"
        aria-hidden
        className="absolute left-0 w-4.5 -rotate-90 scale-0 transition-transform duration-300 group-hover/link:rotate-0 group-hover/link:scale-100 group-focus-visible/link:rotate-0 group-focus-visible/link:scale-100"
      >
        <Star x={0} y={0} r={14} color={`oklch(0.8 0.145 ${hue ?? 45})`} still />
      </svg>
      <span className="transition-transform duration-300 group-hover/link:translate-x-6 group-focus-visible/link:translate-x-6">{children}</span>
    </Link>
  </li>
);

const Group = ({ title, children }: { title: string; children: ReactNode }) => (
  <nav aria-label={title}>
    <h2 className="font-groovy text-xl sm:text-2xl tracking-normal">{title}</h2>
    <ul className="mt-3">{children}</ul>
  </nav>
);

export function Footer() {
  return (
    <footer className="night relative -mt-px overflow-hidden">
      <div className="edge" style={{ background: `linear-gradient(${SAND} 90%, var(--stage) 90%)` }}>
        <Edge under="var(--stage)" shape="drop" />
      </div>
      <div className="relative -mt-px bg-stage">
        <SideStars />
        <div className={cn(container, "relative grid grid-cols-2 gap-x-6 gap-y-10 pt-10 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1.05fr]")}>
          <div className="col-span-full max-w-sm lg:col-span-1">
            <Link href="/" aria-label="Martique, home" className="group/logo inline-block rounded-sm">
              <LogoMark className="h-14 transition-transform duration-300 group-hover/logo:-rotate-6" />
            </Link>
            <p className="mt-5 text-lg font-medium">A marketplace for digital products by independent creators. Pay once, download straight away.</p>
          </div>
          <Group title="Marketplace">
            {marketplace.map(({ href, label }) => (
              <FooterLink key={href} href={href}>
                {label}
              </FooterLink>
            ))}
          </Group>
          <Group title="Shelves">
            {assetTypes.map(({ slug, name, hue }) => (
              <FooterLink key={slug} href={`/explore?category=${slug}`} hue={hue}>
                {name}
              </FooterLink>
            ))}
          </Group>
          <div className="max-sm:col-span-full">
            <h2 className="font-groovy text-xl sm:text-2xl tracking-normal">Say hello</h2>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-5 sm:block">
              <address className="not-italic">
                <a className="inline-block py-1.5 font-medium brush transition-colors hover:text-brand" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
                <br />
                Dhaka, Bangladesh
              </address>
              <ul className="flex gap-2 sm:mt-5 sm:gap-3">
                {social.map(({ name, href, color }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Martique on ${name}`}
                      className={cn("grid size-11 place-items-center rounded-full border-[2.5px] border-outline text-char shadow-[-3px_3px_0_var(--outline)] transition-transform duration-300 ease-[cubic-bezier(0.3,1.8,0.5,1)] hover:-translate-y-1.5 hover:-rotate-8", color)}
                    >
                      <SocialIcon name={name} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <Crew className="mt-22 lg:mt-4" />
        <div className="relative bg-stage-deep">
          <Lawn className="absolute top-0 left-1/2 w-[46rem] -translate-x-1/2 sm:w-[64rem] lg:w-full lg:max-w-[90rem]" />
          {/* Phones and tablets show this one below the other, computers have room for one row. The copyright always comes last. */}
          <div className={cn(container, "relative flex flex-col items-center gap-x-6 gap-y-4 pt-16 pb-8 text-sm sm:pt-22 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:pb-7")}>
            <div className="flex gap-x-6 font-medium">
              <Link href="/privacy" className="py-1.5 brush-hover">
                Privacy Policy
              </Link>
              <Link href="/terms" className="py-1.5 brush-hover">
                Terms & Conditions
              </Link>
            </div>
            <a href="#top" aria-label="Back to top" data-hint="Back to top" className="group/top grid size-11 place-items-center rounded-full border-2 border-ink/60 transition-colors hover:bg-ink hover:text-surface max-lg:order-first">
              <ArrowUp aria-hidden className="size-5 transition-transform duration-300 group-hover/top:-translate-y-1" />
            </a>
            <p className="max-lg:text-center lg:text-right">© {new Date().getFullYear()} Martique. All rights reserved.<br />Powered by <a href="https://thecodeworkstudio.com" className="text-amber-500 brush-hover">The Code Work Studio.</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
