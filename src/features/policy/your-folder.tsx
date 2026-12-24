"use client";

import { BadgeCheck, Camera, FileArchive, Globe, Heart, KeyRound, LogIn, ReceiptText, Scale, Star, Store, UserRound, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { FolderFace } from "@/components/art/policy";
import { useUser } from "@/lib/auth/use-user";
import { cn } from "@/lib/utils";

const people = ["Just looking", "A buyer", "A seller"] as const;

/** `from`: the first of the three above whose folder has this note. The long text below says the same, so change both together. */
const notes: { icon: LucideIcon; title: string; text: string; from: 0 | 1 | 2 }[] = [
  { icon: Globe, title: "Your currency", text: "Taka or dollars, by country. It's only in a cookie.", from: 0 },
  { icon: Scale, title: "What you compare", text: "It stays on your own device.", from: 0 },
  { icon: UserRound, title: "Name and email", text: "For your account and your orders.", from: 1 },
  { icon: KeyRound, title: "Your password", text: "Scrambled. Nobody can read it, not even us.", from: 1 },
  { icon: LogIn, title: "Your logins", text: "When, from which IP address, with which browser.", from: 1 },
  { icon: Camera, title: "Photo, phone, bio", text: "Only what you add. Google brings your photo.", from: 1 },
  { icon: ReceiptText, title: "Orders and payments", text: "But never your card number.", from: 1 },
  { icon: Heart, title: "Cart and wishlist", text: "And the products you looked at last.", from: 1 },
  { icon: Star, title: "Your reviews", text: "Everybody can read them, with your name.", from: 1 },
  { icon: Store, title: "Your shop", text: "Its name, text, links and sales.", from: 2 },
  { icon: FileArchive, title: "Your products", text: "The files are private. Only buyers get a link.", from: 2 },
  { icon: BadgeCheck, title: "Your badge", text: "Legal name, country and proof, if you ask for it.", from: 2 },
];
const papers = ["bg-[#fffaf0]", "bg-[#ffdce7]", "bg-[#e3e0fa]"];

/** A folder that fills up with what we keep, depending on who you are. */
export function YourFolder() {
  const { user } = useUser();
  const [chosen, setChosen] = useState<number>();
  const who = chosen ?? (user?.role === "seller" ? 2 : 1);
  const count = notes.filter(({ from }) => from <= who).length;
  return (
    <div className="mx-auto max-w-[70rem]">
      <fieldset className="mb-8 flex flex-wrap justify-center gap-1.5 sm:mb-10 sm:gap-3">
        <legend className="sr-only">Who are you here?</legend>
        {people.map((name, i) => (
          <label
            key={name}
            className="relative flex h-12 cursor-pointer items-center rounded-full border-[2.5px] border-outline bg-[#fffaf0] px-[clamp(0.7rem,4vw,1rem)] text-[clamp(0.8rem,3.9vw,0.95rem)] font-bold transition-colors select-none hover:bg-[#ffefc4] has-checked:bg-[#ffc85c] has-focus-visible:ring-3 has-focus-visible:ring-ring/50 sm:px-6 sm:text-lg"
          >
            <input type="radio" name="who" checked={who === i} onChange={() => setChosen(i)} className="absolute inset-0 cursor-pointer opacity-0" />
            {name}
          </label>
        ))}
      </fieldset>

      <div className="relative">
        {/* The back of the folder, with its tab */}
        <div aria-hidden className="ml-5 h-11 w-44 rounded-t-2xl border-[3px] border-b-0 border-outline bg-[#ff9f66] pt-2 text-center font-groovy text-xl sm:ml-8 sm:h-13 sm:w-60 sm:pt-2.5 sm:text-2xl">Your folder</div>
        <ul className="grid gap-2.5 rounded-t-2xl border-[3px] border-b-0 border-outline bg-linear-to-b from-[#ff9f66] to-[#ff7d4f] px-3 pt-4 pb-10 sm:grid-cols-2 sm:gap-3.5 sm:px-6 sm:pt-6 sm:pb-12 lg:grid-cols-4">
          {notes.map(({ icon: Icon, title, text, from }, i) => {
            const inside = from <= who;
            return (
              <li key={title} aria-hidden={!inside} className={cn("rounded-[0.9rem] sm:border-[2.5px] sm:border-dashed sm:border-char/35", !inside && "max-sm:hidden")}>
                <div
                  style={{ transitionDelay: inside ? `${(i % 8) * 35}ms` : "0ms" }}
                  className={cn(
                    "h-full rounded-[0.9rem] border-[2.5px] border-outline p-3 transition duration-300 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-3 sm:-m-[2.5px] sm:h-[calc(100%+5px)] sm:p-4",
                    papers[from],
                    i % 2 ? "sm:rotate-[0.8deg]" : "sm:-rotate-[0.8deg]",
                    !inside && "translate-y-10 scale-90 opacity-0",
                  )}
                >
                  <span className="grid size-10 place-items-center rounded-lg border-[2.5px] border-outline bg-[#ffc85c] max-sm:row-span-2">
                    <Icon aria-hidden className="size-5 stroke-[2.5]" />
                  </span>
                  <h3 className="text-[1.05rem] leading-tight font-extrabold tracking-tight sm:mt-3 sm:text-lg sm:leading-tight">{title}</h3>
                  <p className="mt-0.5 text-[0.95rem] leading-snug sm:mt-1">{text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        {/* The front */}
        <div className="relative z-10 -mx-1.5 -mt-5 grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-t-xl rounded-b-3xl border-[3px] border-outline bg-linear-to-br from-[#ffe1a3] to-[#ffb640] px-4 py-3 shadow-[-5px_5px_0_var(--outline)] sm:-mx-3 sm:gap-x-8 sm:px-8 sm:py-4">
          <FolderFace full={who > 0} className="-mt-3 w-32 self-start sm:-mt-4 sm:w-52" />
          <p aria-live="polite" className="text-[1.05rem] leading-snug font-bold text-balance sm:text-2xl sm:leading-tight">
            {["Two notes, and both are on your own device.", `${count} notes. You can ask us for a copy.`, `${count} notes. Three of them are about your shop.`][who]}
          </p>
        </div>
      </div>
    </div>
  );
}
