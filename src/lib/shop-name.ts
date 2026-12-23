/** The name somebody tried on the shop of the home page. It waits in this tab until they apply to sell, also when they log in first. */
const KEY = "martique:shop-name";

export const MAX_SHOP_NAME = 40;

export function keepShopName(name: string) {
  if (name) sessionStorage.setItem(KEY, name);
  else sessionStorage.removeItem(KEY);
}

export const keptShopName = () => sessionStorage.getItem(KEY)?.slice(0, MAX_SHOP_NAME) ?? "";
