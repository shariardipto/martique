/**
 * The application of a new seller while it is being written. It waits in this tab, so it is still there after a refresh, or after making an account.
 * It starts with a name when somebody tried one on the shop of the home page.
 */
const KEY = "martique:shop-plan";

export const MAX_SHOP_NAME = 40;

export interface ShopPlan {
  storeName: string;
  focus: string;
  portfolioUrl: string;
  storeDescription: string;
}

export const emptyPlan: ShopPlan = { storeName: "", focus: "", portfolioUrl: "", storeDescription: "" };

export function keptPlan(): ShopPlan {
  const asked = new URLSearchParams(window.location.search).get("shop")?.slice(0, MAX_SHOP_NAME) ?? "";
  try {
    return { ...emptyPlan, storeName: asked, ...(JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as Partial<ShopPlan>) };
  } catch {
    return { ...emptyPlan, storeName: asked };
  }
}

export const keepPlan = (plan: Partial<ShopPlan>) => sessionStorage.setItem(KEY, JSON.stringify({ ...keptPlan(), ...plan }));

export const dropPlan = () => sessionStorage.removeItem(KEY);
