"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, Mail, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Envelope, Stamp } from "@/components/art/contact";
import { Postbox } from "@/components/art/office";
import { errorOf, TextAreaField, TextField } from "@/components/form/fields";
import { Button } from "@/components/ui/button";
import { answers, type Answer } from "@/lib/answers";
import { CONTACT_EMAIL } from "@/lib/site";

const topics: { name: string; answer?: Answer; hint: string }[] = [
  { name: "An order or download", answer: answers.missing, hint: "Add the order number. It starts with MQ." },
  { name: "A payment problem", answer: answers.refund, hint: "Add the order number. It starts with MQ." },
  { name: "Selling on Martique", answer: answers.approval, hint: "Add the name of your shop, if you have one." },
  { name: "Report a product or review", answer: answers.reviews, hint: "Add the link of the page, and what is wrong with it." },
  { name: "Something else", hint: "Questions, ideas and compliments are all welcome." },
];

const schema = z.object({
  topic: z.string({ error: "Choose a topic" }).min(1, "Choose a topic"),
  message: z.string().trim().min(20, "Write at least 20 characters").max(1500, "Use 1,500 characters or fewer"),
  name: z.string().trim().min(2, "Enter your name"),
});

const copy = (text: string, done: string) =>
  navigator.clipboard.writeText(text).then(
    () => toast.success(done),
    () => toast.error("Your browser didn't let us copy it"),
  );

/** The address, with a key that copies it. */
export const CopyEmail = () => (
  <span className="inline-flex max-w-full items-center rounded-full border-[2.5px] border-outline bg-[#fffaf0] text-char">
    <a href={`mailto:${CONTACT_EMAIL}`} className="flex h-11 items-center gap-2.5 rounded-l-full pr-2 pl-4.5 font-semibold hover:underline">
      <Mail aria-hidden className="size-5 max-[22rem]:hidden" /> {CONTACT_EMAIL}
    </a>
    <button type="button" aria-label="Copy the address" onClick={() => copy(CONTACT_EMAIL, "Address copied")} className="grid size-11 place-items-center rounded-r-full border-l-[2.5px] border-outline bg-pop">
      <Copy aria-hidden className="size-4.5" />
    </button>
  </span>
);

interface Letter {
  subject: string;
  body: string;
}

/** After the last button: the letter is in the visitor's own email app. When that has not opened, there are two other ways. */
function Posted({ letter, onBack }: { letter: Letter; onBack: () => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current!.focus({ preventScroll: true });
    title.current!.closest("[data-letter]")!.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);
  const gmail = `https://mail.google.com/mail/?${new URLSearchParams({ view: "cm", fs: "1", to: CONTACT_EMAIL, su: letter.subject, body: letter.body })}`;
  return (
    <div className="flex flex-col items-center py-4 text-center sm:py-10">
      <div aria-hidden className="relative w-52 pt-16 sm:w-64 sm:pt-20">
        <Postbox className="block w-full" />
        <Envelope className="absolute top-14 left-1/4 w-1/2 animate-[mail_1.1s_ease-in-out_both] sm:top-17" />
      </div>
      <h2 ref={title} tabIndex={-1} className="mt-6 font-groovy text-3xl tracking-normal outline-none sm:text-5xl">
        Your letter is ready
      </h2>
      <p className="mt-3 max-w-md text-lg">It&apos;s waiting in your email app. Press send there, and we&apos;ll answer within one working day.</p>
      <p className="mt-7 font-semibold">Nothing opened?</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <a href={gmail} target="_blank" rel="noopener noreferrer">
            <Mail aria-hidden /> Open in Gmail
          </a>
        </Button>
        <Button variant="outline" onClick={() => copy(`To: ${CONTACT_EMAIL}\nSubject: ${letter.subject}\n\n${letter.body}`, "Letter copied")}>
          <Copy aria-hidden /> Copy the letter
        </Button>
      </div>
      <button type="button" onClick={onBack} className="mt-7 font-medium underline underline-offset-4">
        Back to my letter
      </button>
    </div>
  );
}

/** A letter to the shop. It opens in the visitor's own email app with everything filled in, so they also keep a copy. */
export function ContactForm() {
  const group = useId();
  const form = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { topic: "", message: "", name: "" } });
  const [letter, setLetter] = useState<Letter | null>(null);
  // eslint-disable-next-line react-hooks/incompatible-library -- one small form, it may render again on every choice.
  const chosen = topics.find(({ name }) => name === form.watch("topic"));
  const missing = errorOf(form, "topic");

  return (
    <div data-letter className="sticker scroll-mt-24 rounded-[1.6rem] p-2.5 [background:repeating-linear-gradient(-45deg,#ff8a57_0_20px,#fff8ec_20px_40px,#8f8bc8_40px_60px,#fff8ec_60px_80px)] sm:p-4">
      <div className="rounded-2xl border-[2.5px] border-outline bg-[#fffdf6] px-4.5 pt-5 pb-7 sm:px-10 sm:pt-9 sm:pb-10">
        {letter ? (
          <Posted letter={letter} onBack={() => setLetter(null)} />
        ) : (
          <form
            noValidate
            className="grid gap-7"
            onSubmit={form.handleSubmit(({ name, topic, message }) => {
              const next = { subject: topic, body: `${message}\n\n${name}` };
              window.location.assign(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(next.subject)}&body=${encodeURIComponent(next.body)}`);
              setLetter(next);
            })}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="pt-6 font-groovy text-[clamp(1.5rem,7.8vw,1.9rem)] leading-none tracking-normal sm:pt-10 sm:text-5xl">Dear Martique,</h2>
              <Stamp className="-mt-1 -mr-2 w-[clamp(5.5rem,33vw,8rem)] shrink-0 rotate-3 sm:-mr-4 sm:w-52" />
            </div>

            <fieldset aria-describedby={missing ? `${group}-note` : undefined}>
              <legend className="text-[0.95rem] font-semibold">What is it about?</legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
                {topics.map(({ name }) => (
                  <label
                    key={name}
                    className="relative inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-outline bg-[#fffaf0] px-3 py-1.5 text-center text-[0.9rem] text-balance last:max-sm:col-span-2 sm:px-4 sm:text-[0.95rem] leading-tight font-semibold transition-colors select-none hover:bg-soft has-checked:bg-pop has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                  >
                    <input type="radio" value={name} {...form.register("topic")} className="absolute inset-0 cursor-pointer opacity-0" />
                    {name}
                  </label>
                ))}
              </div>
              {missing && (
                <p id={`${group}-note`} role="alert" className="mt-2 text-sm font-medium text-danger">
                  {missing}
                </p>
              )}
              <div aria-live="polite">
                {chosen?.answer && (
                  <div key={chosen.name} className="mt-4 animate-in rounded-2xl border-[2.5px] border-dashed border-char/45 bg-[#ffefc4] px-4.5 py-3.5 duration-300 fade-in slide-in-from-top-2">
                    <p className="font-bold">{chosen.answer.question}</p>
                    <p className="mt-0.5 leading-snug">
                      {chosen.answer.answer}{" "}
                      {chosen.answer.link && (
                        <Link href={chosen.answer.link.href} className="font-semibold whitespace-nowrap underline underline-offset-4">
                          {chosen.answer.link.label}
                        </Link>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </fieldset>

            <TextAreaField
              form={form}
              name="message"
              label="Your message"
              maxLength={1500}
              hint={chosen?.hint ?? "For an order, add its number. It starts with MQ."}
              className="[&_textarea]:min-h-46 [&_textarea]:rounded-md [&_textarea]:border-0 [&_textarea]:bg-transparent [&_textarea]:[background-image:linear-gradient(transparent_calc(2.25rem-2px),oklch(0.84_0.035_82)_0)] [&_textarea]:[background-size:100%_2.25rem] [&_textarea]:bg-local [&_textarea]:px-1 [&_textarea]:py-0 [&_textarea]:text-lg [&_textarea]:leading-9"
            />
            <TextField
              form={form}
              name="name"
              label="Your name"
              autoComplete="name"
              className="max-w-sm [&_input]:rounded-none [&_input]:rounded-t-md [&_input]:border-0 [&_input]:border-b-[2.5px] [&_input]:bg-transparent [&_input]:px-1 [&_input]:text-lg"
            />
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button type="submit" size="lg" className="max-sm:w-full">
                <Send aria-hidden /> Open in email
              </Button>
              <p className="max-w-64 text-sm leading-snug text-dim max-sm:mx-auto max-sm:text-center">Your email app opens with this letter filled in.</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
