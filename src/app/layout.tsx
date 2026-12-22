import type { Metadata, Viewport } from "next";
import { Anybody, Hind_Siliguri, Onest } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody" });
const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });
// Only for the taka sign. The browser downloads it when a ৳ is on the page.
const taka = Hind_Siliguri({ subsets: ["bengali"], weight: ["500", "700"], variable: "--font-taka", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: { default: "Martique: digital products by independent creators", template: "%s | Martique" },
  description:
    "Buy and sell website templates, UI kits, source code, graphics, illustrations, e-books and slides made by independent creators.",
  openGraph: { siteName: "Martique", type: "website" },
};

export const viewport: Viewport = { themeColor: "#7fdfe4" };

// Runs before the first paint, so the right currency shows straight away.
const showRegion = `document.documentElement.dataset.region=/(?:^|; )region=INTL/.test(document.cookie)?"INTL":"BD"`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anybody.variable} ${onest.variable} ${taka.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: showRegion }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
