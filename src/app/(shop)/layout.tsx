import { Footer } from "@/components/layout/footer";
import { Going } from "@/components/layout/going";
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
      <Navbar />
      <main id="content" className="min-h-[70svh] overflow-x-clip">
        {children}
      </main>
      <Footer />
      <CompareBar />
      <Going />
    </>
  );
}
