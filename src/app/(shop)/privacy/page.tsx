import type { Metadata } from "next";
import { TextPage } from "@/components/shared/text-page";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy policy" intro="What we store, why we need it, and how to have it removed." updated="23 December 2026">
      <h2>What we store</h2>
      <ul>
        <li>Your account: name, email address, profile photo, and the phone number and bio if you add them.</li>
        <li>Your password, only as a scrambled hash. Nobody at Martique can read it.</li>
        <li>What you do in the shop: orders, reviews, cart, wishlist and recently viewed products.</li>
        <li>For sellers: store details, uploaded files, sales, and verification information.</li>
      </ul>
      <h2>Payments</h2>
      <p>
        Payments happen on Stripe or SSLCommerz. We never see or store your card number. We keep the transaction ID, the amount, the
        currency and whether the payment succeeded, because we need them to deliver your order and help you with problems.
      </p>
      <h2>Who else handles your information</h2>
      <ul>
        <li>Vercel hosts the website and the private product files.</li>
        <li>MongoDB Atlas stores the database.</li>
        <li>ImgBB stores public pictures: profile photos and product images.</li>
        <li>Google, only if you choose to log in with Google.</li>
        <li>
          OpenRouter, when you use the product finder. It receives the sentence you typed and public product details, never your name or
          email.
        </li>
      </ul>
      <h2>Cookies</h2>
      <p>
        We use one cookie to keep you logged in and one to remember whether to show taka or dollars. There are no advertising or tracking
        cookies.
      </p>
      <h2>Your location</h2>
      <p>We use the country of your connection to choose a currency. We don&apos;t store your address or exact location.</p>
      <h2>Your choices</h2>
      <p>
        You can change your details in your profile at any time. To get a copy of your information or have your account removed, write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We keep order records for as long as tax law asks us to.
      </p>
    </TextPage>
  );
}
