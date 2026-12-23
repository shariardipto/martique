"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Role } from "@/lib/auth/server";
import { useUser } from "@/lib/auth/use-user";
import type { Amount } from "@/lib/types";

export interface BuyerStats {
  purchases: number;
  spent: Amount;
  downloadable: number;
  reviews: number;
  hue: number | null;
  recentPurchases: { id: string; orderNo: string; paidAt: string; currency: "USD" | "BDT"; total: number; items: { name: string; thumbnail: string }[] }[];
  recentDownloads: { name: string; thumbnail: string; at: string }[];
}
export interface SellerStats {
  products: { total: number; approved: number; pending: number; rejected: number; archived: number };
  sales: number;
  gross: Amount;
  commission: Amount;
  net: Amount;
  rating: { average: number; count: number };
  hue: number | null;
  monthly: { month: string; sales: number; earnings: Amount }[];
  bestSellers: { id: string; name: string; slug?: string | null; thumbnail: string; hue?: number | null; onSale?: boolean; sales: number; net: Amount }[];
  takaPerDollar?: number;
}
export interface AdminStats {
  users: number;
  buyers: number;
  sellers: number;
  products: number;
  pendingProducts: number;
  pendingSellers: number;
  pendingBadges?: number;
  orders: number;
  revenue: Amount;
  commission: Amount;
  monthly: { month: string; sales: number; revenue: Amount }[];
  registrations: { month: string; users: number }[];
  categories: { name: string; object?: string; count: number }[];
}
interface StatsByRole {
  buyer: BuyerStats;
  seller: SellerStats;
  admin: AdminStats;
}

export function useStats<R extends Role>(role: R) {
  const { user } = useUser();
  return useQuery({
    queryKey: ["stats", role, user?.id],
    enabled: Boolean(user),
    queryFn: ({ signal }) => api<{ data: StatsByRole[R] }>(`/stats/${role}`, { signal }).then(({ data }) => data),
  });
}
