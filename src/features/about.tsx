import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Dhaka, HangingSign, Kite, LabelArt, Peg, PieArt, PotPlant, Rickshaw, RickshawWheel, ShopDoor, Signature } from "@/components/art/about";
import { CreatorFace } from "@/components/art/creators";
import { Lawn } from "@/components/art/crew";
import { SAND } from "@/components/art/kit";
import { ProductArt } from "@/components/art/objects";
import { awningImage } from "@/components/art/patterns";
import { Bit, Fold, Glow, Planet, Tube } from "@/components/art/people";
import { Rider } from "@/components/art/rider";
import { Edge, SideStars, Stars } from "@/components/art/scenery";
import { LogoMark } from "@/components/brand/logo";
import { Reveal } from "@/components/shared/reveal";
import { container, SectionHeading } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import { assetTypes } from "@/lib/catalog";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

const PINK = "#eca3bd";
const ORANGE = "#ffa679";
const SPRING = "ease-[cubic-bezier(0.3,1.5,0.5,1)]";

/* ---------- The shop window ---------- */

/** One box in the window: the thing itself, and its label on the shelf. */
const Place = ({ art, title, href, children, className, style }: { art: ReactNode; title: string; href: string; children: ReactNode; className?: string; style?: CSSProperties }) => (
  <li style={style} className={cn("group relative row-span-2 grid grid-rows-subgrid gap-0 overflow-hidden rounded-xl border-[3px] border-char", className)}>
    <div className="relative flex items-end justify-center px-3 pt-5 sm:pt-7">
      {/* The lamp above goes on under the pointer. */}
      <span aria-hidden className="absolute inset-x-[8%] top-0 h-full origin-top scale-y-90 bg-linear-to-b from-white/75 to-white/25 opacity-0 transition duration-300 [clip-path:polygon(38%_0,62%_0,100%_100%,0_100%)] group-hover:scale-y-100 group-hover:opacity-100 group-has-focus-visible:opacity-100" />
      <div className={cn("relative transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-3", SPRING)}>{art}</div>
    </div>
    <div className="relative border-t-[3px] border-char bg-[#fffaf0] px-1 py-2.5 text-center sm:px-4 sm:py-3.5">
      <h3 className="text-[clamp(0.8rem,4.1vw,1.05rem)] leading-tight font-bold tracking-tight sm:text-xl">
        <Link href={href} className="outline-none after:absolute after:-top-60 after:inset-x-0 after:bottom-0 group-has-focus-visible:underline">
          {title}
        </Link>
      </h3>
      <p className="mt-1 text-[0.95rem] leading-snug text-dim max-sm:hidden">{children}</p>
    </div>
  </li>
);

/** The title says "a proper shop window", so here it is: every product type in a box of its own colour, and one box that is still free. */
export function ShopFront({ categories: loaded }: { categories: Category[] }) {
  // Without an answer from the API the window still has its seven boxes, only without the small text.
  const categories: Pick<Category, "slug" | "name" | "hue" | "object" | "description">[] = loaded.length ? loaded : assetTypes.map((type) => ({ ...type, description: "" }));
  // The free box fills what is left of the last shelf.
  const rest = (places: number) => places - (categories.length % places);
  return (
    <section className="night relative overflow-hidden bg-stage">
      <SideStars />
      <Stars className="hidden lg:block" />
      <Rider className="absolute top-24 left-[1.500%] hidden w-[12.5vw] max-w-72 min-[1400px]:w-[18vw] xl:block" />
      <Planet className="absolute top-32 right-[2%] hidden w-[9vw] max-w-48 min-[1400px]:right-[5%] min-[1400px]:w-[12vw] xl:block" />
      <div className={cn(container, "relative pt-10 text-center sm:pt-16")}>
        <h1 className="mx-auto max-w-4xl text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98] text-balance">Digital work deserves a proper shop window</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg font-medium sm:mt-6 sm:text-xl">
          A template or a pattern takes weeks to make, then gets sold as a tiny picture in an endless grid. Martique gives each one its own box, in its
          own colour, with the facts on the label.
        </p>
      </div>

      <div className="day relative z-10 mx-auto mt-12 max-w-[84rem] px-3 [background:none] sm:mt-16 sm:px-8">
        <h2 className="relative z-20 mx-auto -mb-2 w-fit rounded-2xl border-[3px] border-char bg-linear-to-br from-[#aaa6d6] to-[#5a57ab] px-2 py-2 sm:-mb-3 sm:rounded-3xl">
          <span className="block rounded-xl border-[5px] border-dotted border-[#ffc85c] px-5 py-1.5 font-groovy text-2xl tracking-normal text-[#fff8ec] [text-shadow:0_3px_0_var(--char)] sm:rounded-2xl sm:px-9 sm:py-2 sm:text-4xl">On the shelves</span>
        </h2>
        <div aria-hidden className="relative z-10 border-x-[3px] border-t-[3px] border-char sm:-mx-4" style={{ background: `${awningImage} left top / 112px 84px round no-repeat`, height: 84, borderBottom: 0 }} />
        <div className="relative -mt-8 grid items-end gap-x-9 border-x-[3px] border-char bg-linear-to-b from-[#f3e2c4] to-[#fff8ec] to-40% px-2.5 pt-13 sm:px-6 sm:pt-17 xl:grid-cols-[1fr_14.500rem]">
          <div className="pb-8 sm:pb-10">
            <ul className="grid grid-cols-2 gap-2.5 rounded-t-xl border-[3px] border-char bg-[#e9b878] p-2.5 shadow-[0_0_70px_#ffc85c] sm:gap-4 sm:p-4 lg:grid-cols-4">
              {categories.map((category) => (
                <Place
                  key={category.slug}
                  href={`/explore?category=${category.slug}`}
                  title={category.name}
                  style={huedStyle(category.hue)}
                  className="hued bg-linear-to-b from-[oklch(0.94_0.05_var(--h))] to-[oklch(0.8_0.14_var(--h))]"
                  art={<ProductArt kind={category.object} className="w-26 sm:w-40" />}
                >
                  {category.description}
                </Place>
              ))}
              <Place
                href="/become-a-seller"
                title="Your shelf?"
                style={{ "--two": rest(2), "--four": rest(4) } as CSSProperties}
                className="bg-linear-to-b from-[#fff3cf] to-[#ffc85c] [grid-column:span_var(--two)] lg:[grid-column:span_var(--four)]"
                art={<Glow className="h-24 w-auto sm:h-36" />}
              >
                This box is free. Open a shop and fill it.
              </Place>
            </ul>
            <div aria-hidden className="-mx-1.5 h-4 rounded-md border-[3px] border-char bg-linear-to-b from-[#efe8db] to-[#cbc2b3] sm:-mx-3" />
          </div>
          <div aria-hidden className="relative max-xl:hidden">
            <HangingSign className="absolute bottom-[104%] left-6 w-40">
              <LogoMark className="absolute top-[61%] left-[58%] h-auto w-1/2 -translate-1/2 text-[#fff8ec]" />
            </HangingSign>
            <ShopDoor className="w-full" />
            <PotPlant className="absolute -bottom-2 -left-16 w-20" />
            <Fold className="absolute -right-12 -bottom-4 w-36" />
          </div>
        </div>
      </div>
      {/* The pavement */}
      <div aria-hidden className="relative h-5 border-y-[3px] border-char bg-linear-to-b from-[#efe8db] to-[#cbc2b3] sm:h-7" />
    </section>
  );
}

/* ---------- The posters ---------- */

const Portrait = ({ look, className }: { look: number; className: string }) => (
  <div className={cn("absolute rounded-lg border-[3px] border-char bg-[#fffaf0] p-1.5 transition-transform duration-500", SPRING, className)}>
    <div className="overflow-hidden rounded border-[2.5px] border-char">
      <CreatorFace look={look} className="block w-full overflow-hidden" />
    </div>
    <Signature className="mx-auto mt-1.5 w-4/5" />
  </div>
);

const beliefs = [
  {
    title: "Things you can judge",
    text: "File type, size, last update and real sales are on every product page, so you know what you're paying for.",
    color: "#a9c9ec",
    tilt: "md:-rotate-1",
    art: <LabelArt className="size-full" />,
  },
  {
    title: "Made by someone",
    text: "Every shop belongs to a creator with a name. We read each application and look at each product before it goes on sale.",
    color: "#a19ed8",
    tilt: "md:rotate-1",
    art: (
      <div aria-hidden className="relative mx-auto h-full w-full max-w-72">
        <Portrait look={0} className="top-7 left-0 w-[36%] -rotate-6 group-hover:-rotate-12" />
        <Portrait look={3} className="top-7 right-0 w-[36%] rotate-6 group-hover:rotate-12" />
        <Portrait look={1} className="top-0 left-1/2 w-[45%] -translate-x-1/2 group-hover:-translate-y-2" />
      </div>
    ),
  },
  {
    title: "A fair share",
    text: "Creators keep 90% of every sale. Our 10% pays for hosting, payments and the people who answer your emails.",
    color: "#cbdc7a",
    tilt: "md:-rotate-1",
    art: <PieArt className="size-full" />,
  },
];

/** A piece of rope from the middle of this poster to the next one, or off the screen. */
const Rope = ({ className }: { className: string }) => (
  <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden fill="none" className={cn("pointer-events-none absolute top-2 h-9", className)}>
    <path d="M0 4Q50 44 100 4" stroke="var(--char)" strokeWidth={8} vectorEffect="non-scaling-stroke" />
    <path d="M0 4Q50 44 100 4" stroke="#e9b878" strokeWidth={3} vectorEffect="non-scaling-stroke" />
  </svg>
);

export function Beliefs() {
  return (
    <section className="day relative overflow-x-clip bg-paper pt-16 pb-10 sm:pt-24 sm:pb-14">
      <Reveal className={cn(container, "relative")}>
        <SectionHeading title="What we believe" className="mb-10 sm:mb-14" />
        <ul className="grid gap-y-10 md:grid-cols-3 md:gap-x-8 lg:gap-x-10">
          {beliefs.map(({ title, text, color, tilt, art }, i) => (
            <li key={title} className="group relative pt-7">
              <Rope className={cn("right-1/2 w-[60vw] md:w-[50vw]", i > 0 && "md:hidden")} />
              <Rope className={cn("left-1/2 w-[60vw]", i < 2 ? "md:w-[calc(100%+2rem)] lg:w-[calc(100%+2.5rem)]" : "md:w-[50vw]")} />
              <div className={cn("relative h-full origin-top transition-transform duration-500 group-hover:rotate-0", SPRING, tilt)}>
                <Peg className="absolute -top-7 left-1/2 z-10 w-6 -translate-x-1/2" />
                <div className="sticker flex h-full flex-col overflow-hidden rounded-2xl bg-surface">
                  <div style={{ background: color }} className="h-50 border-b-[3px] border-outline px-3 pt-7 pb-3 sm:h-56 sm:pt-8 sm:pb-4 lg:h-64">
                    {art}
                  </div>
                  <div className="px-6 pt-5 pb-7 lg:px-7">
                    <h3 className="text-2xl font-bold lg:text-[1.7rem]">{title}</h3>
                    <p className="mt-2 leading-relaxed text-dim">{text}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ---------- The crew ---------- */

const crew = [
  { name: "Fold", Art: Fold, text: "Keeps the shelves tidy and packs every box.", href: "/explore", link: "See the shelves" },
  { name: "Glow", Art: Glow, text: "Has the ideas, and lights up when a new shop opens.", href: "/become-a-seller", link: "Open a shop" },
  { name: "Tube", Art: Tube, text: "Finds the right thing when you don't know its name.", href: "/finder", link: "Ask Tube" },
  { name: "Bit", Art: Bit, text: "Looks after your files, and picks up the phone.", href: "/contact", link: "Call Bit" },
];

/** The four who are all over the site get their names here. Every row of them stands on its own strip of grass. */
export function MeetTheCrew() {
  return (
    <section style={{ background: PINK }} className="day relative overflow-x-clip">
      <div className="bg-paper">
        <Edge under={PINK} className="-mb-px" />
      </div>
      <Reveal className={cn(container, "relative pt-4 pb-8 sm:pt-6")}>
        <SectionHeading title="Meet the crew" text="Four friends run this shop. You'll bump into them on every page." className="mb-8 sm:mb-12" />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {crew.map(({ name, Art, text, href, link }, i) => (
            <li key={name} className="group relative flex flex-col text-center">
              {i % 2 === 0 && <Lawn className={cn("absolute top-36 left-0 h-auto w-[56rem] max-w-none sm:top-54 sm:w-[90rem]", i > 0 && "lg:hidden")} />}
              <div className="relative flex h-37 items-end justify-center sm:h-55">
                <Art className={cn("h-32 w-auto max-w-none transition-transform duration-300 group-hover:-translate-y-3 sm:h-50", SPRING, name === "Tube" && "h-34 sm:h-53")} />
              </div>
              <div className="relative flex flex-1 flex-col items-center pt-15 sm:pt-22">
                <h3 className="font-groovy text-3xl tracking-normal sm:text-4xl">{name}</h3>
                <p className="mt-2 mb-4 max-w-60 leading-snug font-medium sm:text-lg sm:leading-snug">{text}</p>
                <Button asChild variant="outline" size="sm" className="mt-auto sm:h-11 sm:px-5 sm:text-[0.95rem]">
                  <Link href={href}>{link}</Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ---------- Dhaka ---------- */

const wheel = "absolute top-[62.727%] w-[22.857%] motion-safe:animate-[spin_3.4s_linear_infinite]";

const Pay = ({ sign, title, children }: { sign: string; title: string; children: ReactNode }) => (
  <li className="sticker flex items-center gap-3.5 rounded-2xl bg-[#fffaf0] py-3 pr-6 pl-4 text-left">
    <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-char bg-linear-to-br from-[#ffe1a3] to-[#ffb640] text-2xl font-bold">
      {sign}
    </span>
    <p className="leading-snug">
      <b className="block text-lg">{title}</b>
      <span className="font-medium">{children}</span>
    </p>
  </li>
);

/** The rickshaw stays in the middle, the town goes by behind it. */
export function BuiltInDhaka() {
  return (
    <section style={{ background: ORANGE }} className="day relative overflow-hidden">
      <div style={{ background: PINK }}>
        <Edge under={ORANGE} flip className="-mb-px" />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-b from-transparent to-[#ffdcb5]" />
      <Kite color="violet" className="absolute top-[34%] left-[5%] hidden w-[6.500vw] lg:block motion-safe:animate-[bob_7s_ease-in-out_infinite]" />
      <Kite color="yellow" className="absolute top-[24%] right-[6%] hidden w-[8vw] -scale-x-100 lg:block" />
      <Kite color="pink" className="absolute top-[47%] right-[17%] hidden w-[4.500vw] xl:block motion-safe:animate-[bob_8s_-3s_ease-in-out_infinite]" />
      <Reveal className={cn(container, "relative z-10 pt-6 text-center")}>
        <SectionHeading title="Built in Dhaka, open to everyone" text="Two ways to pay, and the same shelves for everyone." className="mb-8 sm:mb-10" />
        <ul className="mx-auto grid w-fit gap-4 sm:grid-cols-2 sm:gap-6">
          <Pay sign="৳" title="In Bangladesh">
            pay in taka, through SSLCommerz
          </Pay>
          <Pay sign="$" title="Everywhere else">
            pay in dollars, through Stripe
          </Pay>
        </ul>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" variant="outline">
            <Link href="/explore">Explore products</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/become-a-seller">Become a seller</Link>
          </Button>
        </div>
      </Reveal>
      <div aria-hidden className="relative mt-10 h-60 sm:mt-6 sm:h-90 lg:h-100">
        <div className="absolute bottom-0 left-[12%] size-52 rounded-full bg-[#fff1cf] sm:left-[20%] sm:size-84" />
        <div className="absolute bottom-9 left-0 w-[110rem] sm:bottom-12 sm:w-[180rem] 2xl:w-[240rem] motion-safe:animate-[go-by_110s_linear_infinite]">
          <Dhaka className="block w-full" />
        </div>
        <div className="absolute inset-x-0 -bottom-px h-10 border-t-[3px] border-char sm:h-13" style={{ background: SAND }} />
        <div className="absolute bottom-3 left-1/2 aspect-[700/440] w-[19rem] -translate-x-1/2 sm:bottom-4 sm:w-[30rem] lg:w-[34rem]">
          <Rickshaw className="absolute inset-0 size-full" />
          <RickshawWheel className={cn(wheel, "left-[13.714%]")} />
          <RickshawWheel className={cn(wheel, "left-[71.714%]")} />
        </div>
      </div>
    </section>
  );
}
