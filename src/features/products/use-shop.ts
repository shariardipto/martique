"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { messageOf } from "@/lib/forms";

export interface ShopState {
  cart: string[];
  wishlist: string[];
  owned: string[];
}
const nothing: ShopState = { cart: [], wishlist: [], owned: [] };

/** What this visitor has in the cart, saved and bought. One request serves every button on the page. */
export function useShop() {
  const { user, loading } = useUser();
  const canShop = !user || user.role !== "admin";
  const { data = nothing, isPending } = useQuery({
    queryKey: ["shop", user?.id],
    enabled: Boolean(user) && canShop,
    queryFn: () => api<{ data: ShopState }>("/me/shop").then(({ data }) => data),
  });
  return { ...data, user, canShop, loading: loading || (Boolean(user) && canShop && isPending) };
}

const words = {
  cart: { added: "Added to your cart", removed: "Removed from your cart" },
  wishlist: { added: "Saved to your wishlist", removed: "Removed from your wishlist" },
};

/** Adds or removes a product. The button changes at once and changes back if the API says no. */
export function useSaved(list: "cart" | "wishlist") {
  const queries = useQueryClient();
  const router = useRouter();
  const { user } = useUser();
  const key = ["shop", user?.id];

  const { mutate, isPending } = useMutation({
    mutationFn: ({ id, add }: { id: string; add: boolean }) =>
      api<void>(`/${list}/${id}`, { method: add ? "POST" : "DELETE" }),
    onMutate: async ({ id, add }) => {
      await queries.cancelQueries({ queryKey: key });
      const before = queries.getQueryData<ShopState>(key) ?? nothing;
      const rest = before[list].filter((item) => item !== id);
      queries.setQueryData(key, { ...before, [list]: add ? [...rest, id] : rest });
      return before;
    },
    onError: (error, _change, before) => {
      queries.setQueryData(key, before);
      toast.error(messageOf(error));
    },
    onSuccess: (_result, { add }) => {
      toast.success(
        words[list][add ? "added" : "removed"],
        add && list === "cart" ? { action: { label: "View cart", onClick: () => router.push("/cart") } } : undefined,
      );
    },
    onSettled: () => {
      queries.invalidateQueries({ queryKey: key });
      queries.invalidateQueries({ queryKey: [list] });
      queries.invalidateQueries({ queryKey: ["quote"] });
    },
  });

  return {
    busy: isPending,
    toggle: (id: string, add: boolean) => {
      if (user) return mutate({ id, add });
      toast.info("Log in first, then we'll bring you back here.");
      router.push(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
    },
  };
}
