import type { Metadata } from "next";
import Link from "next/link";
import { Bit } from "@/components/art/people";
import { PageSky } from "@/components/shared/page-sky";
import { container } from "@/components/shared/section";
import { ContactForm } from "@/features/contact-form";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Contact" };

const answers = [
  { question: "I paid but can't see my file", answer: "Open Downloads in your dashboard. If the order still says pending after ten minutes, send us its number." },
  { question: "The file doesn't open", answer: "Check the file type and the software listed on the product page. If it still fails, we'll sort it out with the creator." },
  { question: "How long does approval take?", answer: "We look at applications and new products by hand, usually within two working days." },
];

export default function ContactPage() {
  return (
    <>
      <PageSky title="Talk to a person" art={<Bit className="mx-auto w-64" />}>
        <p className="mt-5 max-w-xl text-lg font-medium">
          Write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>{" "}
          or use the form. We answer within one working day.
        </p>
      </PageSky>
      <section className={cn(container, "grid gap-14 pt-8 pb-16 lg:grid-cols-[1.2fr_1fr]")}>
        <ContactForm />
        <div>
          <h2 className="text-2xl font-extrabold">Quick answers</h2>
          <dl className="mt-4">
            {answers.map(({ question, answer }) => (
              <div key={question} className="border-t border-line py-5">
                <dt className="font-semibold">{question}</dt>
                <dd className="mt-1.5 text-dim">{answer}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-line pt-5">
            Refunds and licences are explained in our{" "}
            <Link href="/terms" className="font-semibold underline underline-offset-4">
              terms
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
