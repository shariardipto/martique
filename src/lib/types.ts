import type { PriceView } from "@/components/shared/price";
import type { ObjectKind } from "./catalog";

export interface Page<T> {
  data: T[];
  meta: { total: number; page: number; totalPages: number; pageSize: number };
}

/** One amount in both currencies, in their smallest units. */
export interface Amount {
  USD: number;
  BDT: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  thumbnail: string;
  category: { name: string; slug: string };
  object: ObjectKind;
  hue: number;
  seller: { name: string; slug: string };
  price: PriceView;
  rating: { average: number; count: number };
  totalSales: number;
  fileType: string;
  createdAt: string;
}

export interface ProductDetail extends Product {
  description: string;
  previews: string[];
  demoUrl: string | null;
  tags: string[];
  software: string[];
  file: { type: string; size: number };
  updates: { version: string; note: string; date: string }[];
  updatedAt: string;
}

export type ProductStatus = "pending" | "approved" | "rejected" | "archived";
export type Decision = "pending" | "approved" | "rejected";

export interface StaffProduct extends ProductDetail {
  categoryId: string;
  sellerId: string;
  status: ProductStatus;
  rejectionReason: string | null;
  hidden: boolean;
  priceUsd: number;
  discountUsd: number | null;
  fileName: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  hue: number;
  object: ObjectKind;
  active: boolean;
  productCount: number;
}

export interface Store {
  name: string;
  slug: string;
  description: string;
  links: { website?: string; x?: string; dribbble?: string; github?: string };
  contactEmail: string | null;
  verified: boolean;
  image: string | null;
  bio: string | null;
  joinedAt: string;
  productCount: number;
  totalSales: number;
  rating: number;
  ratingCount: number;
  hue: number;
  /** Their best-selling products. */
  works: { name: string; slug: string; thumbnail: string }[];
  /** The types of products on sale, most first. Only in the answer for one shop. */
  kinds?: { slug: string; name: string; count: number }[];
}

export interface Review {
  id: string;
  product: { id: string; name: string; slug: string };
  buyer: { name: string; image: string | null };
  rating: number;
  comment: string;
  removed: boolean;
  moderationReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  transactionId: string;
  orderNo: string;
  buyer: { name: string; email: string };
  gateway: "stripe" | "sslcommerz";
  amount: number;
  currency: "USD" | "BDT";
  status: "initiated" | "paid" | "failed" | "cancelled";
  validation: { reference?: string; method?: string; result: string; risk?: string } | null;
  validatedAt: string | null;
  createdAt: string;
}

export interface Order {
  id: string;
  orderNo: string;
  buyer: { name: string; email: string };
  currency: "USD" | "BDT";
  subtotal: number;
  discount: number;
  total: number;
  couponCode: string | null;
  paymentStatus: "unpaid" | "paid" | "failed" | "cancelled";
  orderStatus: "pending" | "completed" | "failed" | "cancelled";
  paidAt: string | null;
  createdAt: string;
  items: { productId: string; name: string; slug: string; thumbnail: string; sellerName: string; amount: Amount }[];
  payment?: Payment | null;
}

export interface Download {
  orderId: string;
  orderNo: string;
  paidAt: string;
  productId: string;
  name: string;
  slug: string;
  thumbnail: string;
  sellerName: string;
  hue?: number | null;
  downloadCount: number;
  lastDownloadedAt: string | null;
  available: boolean;
  onSale: boolean;
  file: { type?: string; size?: number };
  update: { version: string; note: string; date: string } | null;
  hasUpdate: boolean;
}

export interface Profile {
  id: string;
  name: string;
  email: string;
  image: string | null;
  phone: string;
  bio: string;
  role: "buyer" | "seller" | "admin";
  status: "active" | "blocked";
  createdAt: string;
  application: {
    storeName: string;
    storeDescription: string;
    portfolioUrl?: string;
    focus?: string;
    status: Decision;
    reason?: string;
    submittedAt: string;
  } | null;
  store: Pick<Store, "slug" | "name" | "description" | "links" | "verified"> & { contactEmail?: string } | null;
  verification: { legalName: string; country: string; proofUrl: string; note?: string; status: Decision; reason?: string } | null;
}
