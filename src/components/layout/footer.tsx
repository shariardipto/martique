import Link from "next/link";
import { SAND } from "@/components/art/kit";
import { Bit } from "@/components/art/people";
import { Edge, SideStars } from "@/components/art/scenery";
import { Logo } from "@/components/brand/logo";
import { SocialIcon } from "@/components/brand/social-icons";
import { container } from "@/components/shared/section";
import { assetTypes } from "@/lib/catalog";
import { CONTACT_EMAIL, TEST_MODE } from "@/lib/site";
import { cn } from "@/lib/utils";

const groups = [
  {
    title: "Marketplace",
    links: [
      { href: "/", label: "Home" },
      { href: "/explore", label: "Explore Products" },
      { href: "/become-a-seller", label: "Become a Seller" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Shelves",
    links: assetTypes.slice(0, 5).map(({ slug, name }) => ({ href: `/explore?category=${slug}`, label: name })),
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
    ],
  },
];

const social = [
  { name: "X", href: "https://x.com" },
  { name: "Facebook", href: "https://facebook.com" },
  { name: "GitHub", href: "https://github.com/shariardipto/martique" },
] as const;

export function Footer() {
  return (
    <footer className="night relative overflow-hidden bg-stage">
      <SideStars />
      <div className="edge -mt-px" style={{ background: SAND }}>
        <Edge under="var(--stage)" shape="drop" />
      </div>
      <div className={cn(container, "relative grid gap-12 pt-8 pb-10 md:grid-cols-[1.6fr_repeat(3,1fr)] xl:pr-40")}>
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4">
            A marketplace for digital products by independent creators. Pay once, download straight away.
          </p>
          <address className="mt-5 not-italic">
            <a className="font-medium underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <br />
            Dhaka, Bangladesh
          </address>
          <ul className="mt-5 flex gap-2">
            {social.map(({ name, href }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Martique on ${name}`}
                  className="grid size-10 place-items-center rounded-full border-2 border-ink/60 transition-colors hover:bg-ink hover:text-surface"
                >
                  <SocialIcon name={name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-lg font-bold">{title}</h2>
            <ul className="mt-4 grid gap-2.5">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="underline-offset-4 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className={cn(container, "relative")}>
        <Bit className="absolute right-8 bottom-full hidden w-28 xl:block" />
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t-2 border-ink py-6 text-sm">
          <p>© {new Date().getFullYear()} Martique. All rights reserved.</p>
          {TEST_MODE && <p>Preview version: payments run in test mode, and some products and reviews are samples.</p>}
        </div>
      </div>
    </footer>
  );
}
