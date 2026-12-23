"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { messageOf } from "@/lib/forms";
import type { Product } from "@/lib/types";
import type { ShopState } from "../products/use-shop";

type List = "cart" | "wishlist";
interface Change {
  product: Product;
  /** Done one after the other. */
  moves: { list: List; add: boolean }[];
  done: string;
  undo?: boolean;
}
const mutationKey = ["move"];

/** The cart and what is saved for later. Products move between the two at once, and come back if the API says no. */
export function useCart() {
  const queries = useQueryClient();
  const { user } = useUser();
  const load = (list: List) => ({
    queryKey: [list, user?.id],
    enabled: Boolean(user),
    queryFn: ({ signal }: { signal: AbortSignal }) => api<{ data: Product[] }>(`/${list}`, { signal }).then(({ data }) => data),
  });
  const cart = useQuery(load("cart"));
  const wishlist = useQuery(load("wishlist"));

  const { mutate } = useMutation({
    mutationKey,
    mutationFn: async ({ product, moves }: Change) => {
      for (const { list, add } of moves) await api<void>(`/${list}/${product.id}`, { method: add ? "POST" : "DELETE" });
    },
    onMutate: async ({ product, moves }) => {
      await Promise.all(["cart", "wishlist", "shop"].map((list) => queries.cancelQueries({ queryKey: [list] })));
      for (const { list, add } of moves) {
        queries.setQueryData<Product[]>([list, user?.id], (before = []) => {
          const rest = before.filter(({ id }) => id !== product.id);
          return add ? [product, ...rest] : rest;
        });
        queries.setQueryData<ShopState>(["shop", user?.id], (before) => {
          if (!before) return before;
          const rest = before[list].filter((id) => id !== product.id);
          return { ...before, [list]: add ? [...rest, product.id] : rest };
        });
      }
    },
    onError: (error) => void toast.error(messageOf(error)),
    onSuccess: (_result, { product, moves, done, undo }) => {
      const back = moves.map(({ list, add }) => ({ list, add: !add })).reverse();
      toast.success(done, undo ? { action: { label: "Undo", onClick: () => mutate({ product, moves: back, done: "Back where it was" }) } } : undefined);
    },
    onSettled: () => {
      // Only after the last change, so a list from the API never brings back a box that is on its way out.
      if (queries.isMutating({ mutationKey }) > 1) return;
      for (const list of ["shop", "cart", "wishlist", "quote"]) queries.invalidateQueries({ queryKey: [list] });
    },
  });

  const isSaved = (product: Product) => wishlist.data?.some(({ id }) => id === product.id);
  return {
    cart,
    wishlist,
    remove: (product: Product, list: List) => mutate({ product, moves: [{ list, add: false }], done: list === "cart" ? "Removed from your cart" : "Removed from your wishlist", undo: true }),
    keepForLater: (product: Product) =>
      mutate({ product, moves: [...(isSaved(product) ? [] : [{ list: "wishlist" as const, add: true }]), { list: "cart", add: false }], done: "Saved for later", undo: true }),
    putInCart: (product: Product) =>
      mutate({ product, moves: [{ list: "cart", add: true }, { list: "wishlist", add: false }], done: "Moved to your cart", undo: true }),
  };
}
