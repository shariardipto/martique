import { Camera } from "lucide-react";
import { GlowBehind, GlowLegs, Holding } from "@/components/art/door";
import { Art, Face } from "@/components/art/kit";
import { LogoMark } from "@/components/brand/logo";
import { passwordRules } from "@/lib/auth/validation";
import { cn } from "@/lib/utils";

const words = ["Password", "A good start", "Almost there", "Strong password"];

interface MemberCardProps {
  name: string;
  email: string;
  image: string | null;
  password: string;
  /** The id of the file input, so a tap on the picture opens it. */
  picker: string;
}

/** Glow holds the card of the new member. It fills itself in while you type. Only for the eyes: the form says the same. */
export function MemberCard({ name, email, image, password, picker }: MemberCardProps) {
  const stars = passwordRules.filter(({ test }) => test(password)).length;
  return (
    <div aria-hidden className="relative -mb-9 px-3 lg:absolute lg:right-full lg:bottom-0 lg:mr-11 lg:mb-0 lg:w-[23.5rem] xl:mr-20 xl:w-[27rem] lg:px-0 lg:pb-[4.6rem]">
      <GlowBehind className="absolute right-4 bottom-full -mb-[3.7rem] w-[29vw] max-w-28 lg:right-auto lg:max-w-none lg:left-1/2 lg:-mb-[8.2rem] lg:w-64 lg:-translate-x-1/2" />
      <GlowLegs className="absolute bottom-0 left-1/2 w-28 -translate-x-1/2 max-lg:hidden" />
      <div className="day sticker relative rounded-t-[1.3rem] bg-[#fffaf0] text-ink lg:rotate-[-1.5deg] lg:rounded-b-[1.3rem]">
        <div className="flex h-10 items-center justify-between rounded-t-[1.1rem] border-b-[3px] border-outline bg-[linear-gradient(120deg,#ffb07c,#ff8a57)] px-4 lg:h-14 lg:px-5">
          <LogoMark className="h-5 w-auto lg:h-7" />
          <span className="font-groovy text-lg lg:text-2xl">Member card</span>
        </div>
        <div className="flex items-center gap-4 px-4 pt-3 pb-12 lg:gap-5 lg:p-5">
          <label htmlFor={picker} className="group relative block size-16 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-[3px] border-outline bg-[linear-gradient(160deg,#aaa6d6,#7a76bd)] lg:size-28">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element -- any address on the web, only to look at
              <img key={image} src={image} alt="" className="size-full object-cover" onError={(event) => (event.currentTarget.style.visibility = "hidden")} />
            ) : (
              <Art box="-46 -38 92 84" className="size-full">
                <Face x={0} y={0} size={1.1} />
              </Art>
            )}
            <span className="absolute inset-0 grid place-items-center bg-char/55 text-cream opacity-0 transition-opacity group-hover:opacity-100">
              <Camera className="size-6 lg:size-8" />
            </span>
          </label>
          <div className="min-w-0 flex-1">
            <p className={cn("line-clamp-2 font-groovy leading-tight break-words", name.length > 18 ? "text-xl lg:text-2xl" : "text-2xl lg:text-3xl", !name.trim() && "text-ink/35")}>{name.trim() || "Your name"}</p>
            <p className={cn("mt-1 truncate text-sm font-medium lg:text-base", !email && "text-ink/45")}>{email || "you@example.com"}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-5 pb-5 max-lg:hidden">
          {passwordRules.map(({ label }, i) => (
            <svg key={label} viewBox="-16 -16 32 32" className="size-10">
              <path d={STAR} fill="var(--soft)" stroke="var(--line)" strokeWidth={2} strokeLinejoin="round" />
              <path d={STAR} fill="url(#yellow)" stroke="var(--char)" strokeWidth={2.4} strokeLinejoin="round" className={cn("transition-[scale] duration-300 ease-[cubic-bezier(0.3,1.9,0.5,1)]", i < stars ? "scale-100" : "scale-0")} />
            </svg>
          ))}
          <span className="ml-1.5 font-semibold inside:invisible">{words[stars]}</span>
        </div>
        <span className="invisible absolute right-4 bottom-11 rounded-xl lg:bottom-3 border-4 border-[#c93a6b] px-3 py-1 font-groovy text-2xl text-[#c93a6b] rotate-[-9deg] inside:visible inside:animate-[stamp_260ms_ease-in] lg:text-4xl">Welcome!</span>
        <Holding className="absolute top-1/2 -left-5 w-12 max-lg:hidden" />
        <Holding className="absolute top-1/2 -right-5 w-12 -scale-x-100 max-lg:hidden" />
      </div>
    </div>
  );
}

const STAR = `M${Array.from({ length: 10 }, (_, i) => {
  const angle = (i * Math.PI) / 5 - Math.PI / 2;
  const r = i % 2 ? 6.6 : 14;
  return `${(r * Math.cos(angle)).toFixed(1)} ${(r * Math.sin(angle)).toFixed(1)}`;
}).join("L")}z`;
