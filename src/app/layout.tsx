import type { Metadata, Viewport } from "next";
import { Paints } from "@/components/art/kit";
import { Providers } from "@/components/providers";
import { BRAND_HUE, brushImage, popBrush } from "@/theme/brush";
import { fonts } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: { default: "Martique: digital products by independent creators", template: "%s | Martique" },
  description:
    "Buy and sell website templates, UI kits, source code, graphics, illustrations, e-books and slides made by independent creators.",
  openGraph: { siteName: "Martique", type: "website" },
};

export const viewport: Viewport = { themeColor: "#2e2c2f" };

// Runs before the first paint, so the right currency and the right buttons in the menu show straight away.
// The second part tells the menu when to float (`floats:` in globals.css), also while the rest of the page still wakes up. Two different places, so it doesn't jump to and fro on the line between them.
const early = `(d=>{d.region=/(?:^|; )region=INTL/.test(document.cookie)?"INTL":"BD";try{d.visitor=localStorage.getItem("martique:visitor")||"guest"}catch{d.visitor="guest"}})(document.documentElement.dataset);addEventListener("scroll",()=>{const m=document.getElementById("site-menu"),f="data-floats";m&&m.toggleAttribute(f,scrollY>(m.hasAttribute(f)?4:12))},{passive:true})`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: early }} />
        <style>{`:root{--brush:${popBrush(BRAND_HUE)};--brush-ink:${brushImage("#2e2c2f")}}`}</style>
        <Paints />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
