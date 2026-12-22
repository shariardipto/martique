import type { Metadata } from "next";
import { TextPage } from "@/components/shared/text-page";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function TermsPage() {
  return (
    <TextPage title="Terms and conditions" intro="The agreement between you, the creators and Martique, in plain words." updated="23 December 2026">
      <h2>Your account</h2>
      <p>
        Use your real name and an email address you can open. Keep your password to yourself. We can block an account that breaks these terms,
        and a blocked account can&apos;t buy, sell or download.
      </p>
      <h2>Buying</h2>
      <ul>
        <li>You buy a licence to use a digital file. The creator still owns the work.</li>
        <li>You may use a product in your own projects and in projects for your clients.</li>
        <li>You may not resell, share or give away the file on its own.</li>
        <li>Prices are shown in taka for Bangladesh and in US dollars elsewhere, and include any discount.</li>
      </ul>
      <h2>Refunds</h2>
      <p>
        A download can&apos;t be handed back, so we don&apos;t refund a change of mind. If a file is broken, or isn&apos;t what the page
        described, write to us within 14 days and we&apos;ll fix it or return your money.
      </p>
      <h2>Selling</h2>
      <ul>
        <li>You need an approved application before you can sell, and every product is checked before it goes on sale.</li>
        <li>Only upload work you made or have the right to sell.</li>
        <li>Describe exactly what&apos;s in the file. We reject products that don&apos;t match their page.</li>
        <li>Martique keeps 10% of each sale. You earn the other 90%.</li>
      </ul>
      <h2>Reviews</h2>
      <p>
        Only buyers can review a product, once each. Be honest and be kind. We remove reviews that are abusive, off topic or paid for, and we
        always record why.
      </p>
      <h2>Changes and questions</h2>
      <p>
        If we change these terms, the date at the top changes too. Questions are welcome at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </TextPage>
  );
}
