import { Hero } from "@/features/home/hero";
import {
  AskMartique,
  Creators,
  CustomerReviews,
  Featured,
  HowItWorks,
  Recent,
  SellBand,
  Shelves,
  ToNight,
  Trending,
  WhyMartique,
} from "@/features/home/sections";
import { publicList } from "@/lib/api";
import type { Category, Product, Review, Store } from "@/lib/types";

export const revalidate = 60;

export default async function HomePage() {
  const [featured, trending, recent, stores, categories, reviews] = await Promise.all([
    publicList<Product>("/products/featured"),
    publicList<Product>("/products/trending"),
    publicList<Product>("/products/recent"),
    publicList<Store>("/sellers/featured"),
    publicList<Category>("/categories"),
    publicList<Review>("/reviews/latest"),
  ]);
  return (
    <>
      <Hero />
      <Featured products={featured} />
      <ToNight />
      <Creators stores={stores} />
      <AskMartique />
      <HowItWorks />
      <Shelves categories={categories} />
      <Trending products={trending} />
      <Recent products={recent} />
      <WhyMartique sample={trending[0]} />
      <ToNight />
      <CustomerReviews reviews={reviews} />
      <SellBand />
    </>
  );
}
