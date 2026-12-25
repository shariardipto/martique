import type { Metadata } from "next";
import { Handshake } from "@/components/art/policy";
import { SectionHeading } from "@/components/shared/section";
import { CanI } from "@/features/policy/can-i";
import { List, Mail, PolicyPage, type Part } from "@/features/policy/policy-page";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "What you may do with a file from Martique, when you get your money back, and how selling works. In plain words.",
};

const parts: Part[] = [
  {
    id: "account",
    title: "Your account",
    text: (
      <p>
        Use your real name and an email address you can open. Keep your password to yourself. We can block an account that breaks these terms, and a
        blocked account can&apos;t buy, sell or download.
      </p>
    ),
  },
  {
    id: "buying",
    title: "Buying",
    text: (
      <>
        <p>You buy a licence to use a digital file. The creator still owns the work.</p>
        <List sign="yes" items={["You may use a product in your own projects.", "You may use it in projects for your clients."]} />
        <List sign="no" items={["You may not resell the file on its own.", "You may not share it or give it away on its own."]} />
        <p>If the product page names an open licence, such as MIT or CC0, that licence applies instead and may allow more.</p>
        <p>
          What you bought stays in Downloads on your dashboard, also when it&apos;s no longer for sale. Prices are shown in taka in Bangladesh and in US
          dollars elsewhere, and include any discount.
        </p>
      </>
    ),
  },
  {
    id: "refunds",
    title: "Refunds",
    text: (
      <p>
        A download can&apos;t be handed back, so we don&apos;t refund a change of mind. If a file is broken, or isn&apos;t what the page described, write
        to <Mail /> within 14 days, and we&apos;ll fix it or return your money.
      </p>
    ),
  },
  {
    id: "selling",
    title: "Selling",
    text: (
      <List
        items={[
          "We have to approve your application before you can sell, and we check every product before it goes on sale.",
          "Only upload work you made, or have the right to sell.",
          "Describe exactly what's in the file. We reject products that don't match their page.",
          "Martique keeps 10% of every sale. You earn the other 90%. Your Earnings page counts it, but payouts aren't automatic yet.",
        ]}
      />
    ),
  },
  {
    id: "reviews",
    title: "Reviews",
    text: (
      <p>
        Only buyers can review a product, once each. You can change your review later, or delete it. Be honest and be kind. We remove reviews that are
        abusive, off topic or paid for, and we always record why.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    text: <p>If we change these terms, the date at the top of this page changes too.</p>,
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      href="/terms"
      title="Terms and conditions"
      intro="What you, the creators and Martique agree on, in plain words."
      updated="24 December 2026"
      art={<Handshake className="mx-auto w-72 sm:w-96 lg:w-full" />}
      color="#ffa679"
      parts={parts}
    >
      <SectionHeading title="Ask the traffic light" text="The short version. Pick a question." className="mb-8 sm:mb-10" />
      <CanI />
    </PolicyPage>
  );
}
