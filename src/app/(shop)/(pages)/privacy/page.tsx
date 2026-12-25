import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { FoldInSafe } from "@/components/art/policy";
import { SectionHeading } from "@/components/shared/section";
import { List, Mail, PolicyPage, type Part } from "@/features/policy/policy-page";
import { YourFolder } from "@/features/policy/your-folder";
import { canSendEmail } from "@/lib/email";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Martique keeps about you, who else gets to see it, and how to have it removed. No ads and no tracking.",
};

/** Everybody who gets something from us. Their names are links to their own privacy pages. */
const helpers = [
  { name: "Vercel", href: "https://vercel.com/legal/privacy-policy", text: "Runs the website, and holds the files of the products." },
  { name: "MongoDB Atlas", href: "https://www.mongodb.com/legal/privacy/privacy-policy", text: "Holds our database: accounts, orders and reviews." },
  { name: "Stripe", href: "https://stripe.com/privacy", text: "Takes payments in dollars. It gets your email address and what you buy." },
  { name: "SSLCommerz", href: "https://sslcommerz.com/privacy-policy/", text: "Takes payments in taka. It gets your name, your email address and what you buy." },
  { name: "ImgBB", href: "https://imgbb.com/privacy", text: "Holds the pictures everybody can see: profile photos and product pictures." },
  { name: "Google", href: "https://policies.google.com/privacy", text: "Only if you log in with Google. It gives us your name, email address and photo." },
  {
    name: "OpenRouter",
    href: "https://openrouter.ai/privacy",
    text: "Runs our AI. It gets what you type in the product finder, or a seller's notes about a product. We never send your name or email address along.",
  },
];

const parts = (): Part[] => [
  {
    id: "keep",
    title: "What we keep",
    text: (
      <>
        <p>If you only look around, our database has nothing about you. Once you make an account, we keep:</p>
        <List
          items={[
            "Your name and email address. Also a photo, phone number and bio, if you add them.",
            "Your password, but only scrambled. Nobody at Martique can read it.",
            "For every login: the time, the IP address and the browser.",
            "What you do in the shop: orders, payments, downloads, reviews, your cart, your wishlist and the products you looked at last.",
          ]}
        />
        <p>
          If you open a shop, we also keep your application, your shop&apos;s details, your products with their files, and your sales. For the verified
          badge we ask for your legal name, your country and a link that proves who you are.
        </p>
      </>
    ),
  },
  {
    id: "others",
    title: "What others can see",
    text: (
      <List
        items={[
          "A review shows your name and your photo to everybody.",
          "A shop's page shows what the seller filled in: the name, the text, the links and the contact address.",
          "Sellers see what they sold, but not who bought it.",
          "The people who run Martique can see accounts, orders and payments, to help you and to check sellers.",
        ]}
      />
    ),
  },
  {
    id: "payments",
    title: "Payments",
    text: (
      <p>
        You pay on the page of Stripe or SSLCommerz. We never see or store your card number. We keep the transaction ID, the amount, the currency and
        whether the payment succeeded, because we need them to deliver your order and to help you with problems.
      </p>
    ),
  },
  {
    id: "helpers",
    title: "Who helps us",
    text: (
      <>
        <p>These companies do a part of the work, and get only what they need for it.</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {helpers.map(({ name, href, text }) => (
            <li key={name} className="rounded-2xl border-[2.5px] border-outline bg-surface p-4 text-base leading-snug sm:last:odd:col-span-2">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}, their privacy page, in a new tab`}
                className="group inline-flex items-center gap-1 py-1 text-xl font-extrabold tracking-tight"
              >
                <span className="brush-hover">{name}</span>
                <ArrowUpRight aria-hidden className="size-5 stroke-[2.75] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        {canSendEmail() && <p>If you ask for a new password, a mail service brings you the link, so it gets your email address too.</p>}
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    text: (
      <>
        <List
          items={[
            "One cookie keeps you logged in.",
            "One remembers whether to show taka or dollars.",
            "One is there for a few minutes while you log in with Google, so nobody else can finish it for you.",
          ]}
        />
        <p>There are no advertising or tracking cookies.</p>
        <p>Your browser also remembers the products you compare, and a shop plan you haven&apos;t sent yet. That stays on your device.</p>
      </>
    ),
  },
  {
    id: "location",
    title: "Your location",
    text: (
      <p>
        We use the country of your connection to choose a currency. We never ask for your street address or your exact location. What comes closest is the
        IP address we keep with every login.
      </p>
    ),
  },
  {
    id: "choices",
    title: "Your choices",
    text: (
      <p>
        You can change your details in your profile at any time. To get a copy of your information, or to have your account removed, write to <Mail />. We
        keep order records for as long as tax law asks us to.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <PolicyPage
      href="/privacy"
      title="Privacy policy"
      intro="What we keep about you, who else sees it, and how to have it removed."
      updated="24 December 2026"
      art={<FoldInSafe className="mx-auto w-60 sm:w-72 lg:w-full" />}
      color="#a19ed8"
      parts={parts()}
    >
      <SectionHeading title="What's in your folder?" text="Pick who you are, and look inside." className="mb-7 sm:mb-9" />
      <YourFolder />
    </PolicyPage>
  );
}
