import { Ticker } from "@/components/brand/doodles";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { CompareBar } from "@/features/products/compare-bar";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#content" className="sr-only z-50 bg-ink p-3 text-surface focus:not-sr-only focus:fixed">
        Skip to content
      </a>
      <SmoothScroll />
      <Ticker />
      <Navbar />
      <main id="content" className="min-h-[70svh]">
        {children}
      </main>
      <Footer />
      <CompareBar />
    </>
  );
}
