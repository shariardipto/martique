import { Hero } from "@/features/home/hero";
import {
  AskMartique,
  Creators,
  CustomerReviews,
  Featured,
  HowItWorks,
  Recent,
  SellBand,
  Trending,
  WhyMartique,
} from "@/features/home/sections";
import { publicList } from "@/lib/api";
import type { Product, Review, Store } from "@/lib/types";

export const revalidate = 60;

export default async function HomePage() {
  const [featured, trending, recent, stores, reviews] = await Promise.all([
    publicList<Product>("/products/featured"),
    publicList<Product>("/products/trending"),
    publicList<Product>("/products/recent"),
    publicList<Store>("/sellers/featured"),
    publicList<Review>("/reviews/latest"),
  ]);
  return (
    <>
      <Hero />
      <Featured products={featured} />
      <Trending products={trending} />
      <Recent products={recent} />
      <AskMartique />
      <Creators stores={stores} />
      <WhyMartique sample={trending[0]} />
      <HowItWorks />
      <CustomerReviews reviews={reviews} />
      <SellBand stores={stores} />
    </>
  );
}
