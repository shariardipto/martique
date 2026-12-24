import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BitOnPhone, Cord, FreeCan, Ringing } from "@/components/art/contact";
import { INK, SAND } from "@/components/art/kit";
import { Edge, SideStars, Stars } from "@/components/art/scenery";
import { SkyRibbon } from "@/components/shared/page-sky";
import { container } from "@/components/shared/section";
import { ContactForm, CopyEmail } from "@/features/contact-form";
import { DhakaClock } from "@/features/dhaka-clock";
import { answers, type Answer } from "@/lib/answers";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about an order, a payment or your shop? Write to Martique, and a person answers within one working day.",
};

/** Bit is on the phone, and the other can is for the visitor. One string between them, on every screen. */
const Call = () => (
  <div aria-hidden className="relative z-10 mt-14 -mb-9 flex items-end sm:mt-4 lg:-mt-48 lg:-mb-14 lg:ml-[33rem]">
    <FreeCan className="mb-[15px] w-18 shrink-0 sm:mb-[25px] sm:w-26 lg:mb-[27px]" />
    <Cord className="-z-1 -mr-[21px] mb-[18px] -ml-[26px] h-[59px] min-w-0 flex-1 sm:-mr-[31px] sm:mb-[28px] sm:-ml-[38px] sm:h-[91px] lg:-mr-[37px] lg:mb-[15px] lg:h-[125px]" />
    <div className="relative w-42 shrink-0 sm:w-64 lg:w-76">
      <BitOnPhone className="block w-full" />
      <Ringing className="absolute top-[36%] -left-[9%] w-[17%]" />
      <p className="day absolute -top-3 right-[88%] rounded-2xl border-[3px] border-char bg-[#fffaf0] px-4 py-2 text-center text-[0.95rem] leading-tight font-bold whitespace-nowrap sm:top-2 sm:px-5 sm:py-3 sm:text-lg sm:leading-tight">
        Hello? <br />
        Bit speaking!
        <svg viewBox="0 0 30 24" fill="#fffaf0" stroke={INK} strokeWidth={3} strokeLinejoin="round" className="absolute top-[58%] -right-5.5 w-6 overflow-visible">
          <path d="M2 2q14 2 26 14Q12 20 2 16" />
          <path d="M-6 3.8h11v10.6h-11z" stroke="none" />
        </svg>
      </p>
    </div>
  </div>
);

export default function ContactPage() {
  return (
    <>
      <section className="night relative overflow-hidden bg-stage" style={{ backgroundImage: `linear-gradient(to top, ${SAND} 3px, transparent 3px)` }}>
        <SideStars />
        <Stars className="left-[62%] hidden w-[38%] lg:block" />
        <SkyRibbon />
        <div className={cn(container, "relative pt-10 sm:pt-16")}>
          <div className="relative lg:max-w-3xl">
            <h1 className="text-[clamp(2.7rem,6vw,5.4rem)] leading-[0.98] text-balance">Talk to a person</h1>
            <p className="mt-5 mb-6 max-w-xl text-lg font-medium sm:text-xl">A person reads every message, and answers within one working day. Send the letter below, or write to our address.</p>
            <CopyEmail />
          </div>
          <Call />
        </div>
        <Edge under={SAND} className="-mb-px sm:h-28 lg:h-[8vw]" />
      </section>

      <section className={cn(container, "grid items-start gap-x-10 gap-y-12 pt-8 pb-16 lg:grid-cols-[1.45fr_1fr] lg:pt-12 lg:pb-24 xl:gap-x-14")}>
        <ContactForm />
        <div className="grid gap-9">
          <DhakaClock />
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Quick answers</h2>
            <div className="mt-5 grid gap-3">
              {Object.values<Answer>(answers).map(({ question, answer, link }, i) => (
                <details
                  key={question}
                  name="answers"
                  open={i === 0}
                  className="group rounded-2xl border-[2.5px] border-outline bg-surface [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-300 open:[&::details-content]:h-auto"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl py-3 pr-3.5 pl-5 text-lg leading-snug font-bold [&::-webkit-details-marker]:hidden">
                    {question}
                    <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border-[2.5px] border-outline bg-[#fffaf0] transition group-open:rotate-45 group-open:bg-pop">
                      <Plus className="size-4.5 stroke-3" />
                    </span>
                  </summary>
                  <p className="pr-6 pb-4.5 pl-5 text-dim">
                    {answer}{" "}
                    {link && (
                      <Link href={link.href} className="font-semibold whitespace-nowrap text-ink underline underline-offset-4">
                        {link.label}
                      </Link>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
