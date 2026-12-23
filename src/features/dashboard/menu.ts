import {
  ArrowDownToLine,
  BadgeCheck,
  ChartColumn,
  CreditCard,
  Heart,
  LayoutDashboard,
  type LucideIcon,
  MessageSquareText,
  Package,
  PackagePlus,
  ReceiptText,
  Shapes,
  Store,
  TicketPercent,
  UserRound,
  UsersRound,
  Wallet,
} from "lucide-react";
import type { Role } from "@/lib/auth/server";
import type { AdminStats, SellerStats } from "./use-stats";

export interface MenuItem {
  href: string;
  label: string;
  /** For the row of tabs on phones. Items without it are only in the menu. */
  tab?: string;
  icon: LucideIcon;
}
interface MenuGroup {
  title?: string;
  items: MenuItem[];
}

const shopping = (tabs: boolean): MenuItem[] => [
  { href: "/dashboard/buyer/purchases", label: "My purchases", icon: ReceiptText, tab: tabs ? "Purchases" : undefined },
  { href: "/dashboard/buyer/downloads", label: "Downloads", icon: ArrowDownToLine, tab: tabs ? "Downloads" : undefined },
  { href: "/dashboard/buyer/wishlist", label: "Wishlist", icon: Heart, tab: tabs ? "Wishlist" : undefined },
  { href: "/dashboard/buyer/reviews", label: "My reviews", icon: MessageSquareText },
];

/** One menu per role. Sellers can also shop, so they get the shopping pages too. */
export const menus: Record<Role, MenuGroup[]> = {
  buyer: [
    {
      items: [
        { href: "/dashboard/buyer", label: "Overview", icon: LayoutDashboard, tab: "Overview" },
        ...shopping(true),
        { href: "/dashboard/buyer/profile", label: "Profile", icon: UserRound },
      ],
    },
  ],
  seller: [
    {
      title: "Store",
      items: [
        { href: "/dashboard/seller", label: "Overview", icon: LayoutDashboard, tab: "Overview" },
        { href: "/dashboard/seller/products", label: "My products", icon: Package, tab: "Products" },
        { href: "/dashboard/seller/products/add", label: "Add product", icon: PackagePlus, tab: "Add" },
        { href: "/dashboard/seller/sales", label: "Sales", icon: ChartColumn, tab: "Sales" },
        { href: "/dashboard/seller/earnings", label: "Earnings", icon: Wallet },
        { href: "/dashboard/seller/reviews", label: "Reviews", icon: MessageSquareText },
        { href: "/dashboard/seller/profile", label: "Profile", icon: UserRound },
      ],
    },
    { title: "Shopping", items: shopping(false) },
  ],
  admin: [
    { items: [{ href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard, tab: "Overview" }] },
    {
      title: "People",
      items: [
        { href: "/dashboard/admin/users", label: "Users", icon: UsersRound, tab: "Users" },
        { href: "/dashboard/admin/sellers", label: "Seller applications", icon: Store },
        { href: "/dashboard/admin/verifications", label: "Verification", icon: BadgeCheck },
      ],
    },
    {
      title: "Shop",
      items: [
        { href: "/dashboard/admin/products", label: "Products", icon: Package, tab: "Products" },
        { href: "/dashboard/admin/reviews", label: "Reviews", icon: MessageSquareText },
        { href: "/dashboard/admin/categories", label: "Categories", icon: Shapes },
        { href: "/dashboard/admin/coupons", label: "Coupons", icon: TicketPercent },
      ],
    },
    {
      title: "Money",
      items: [
        { href: "/dashboard/admin/orders", label: "Orders", icon: ReceiptText, tab: "Orders" },
        { href: "/dashboard/admin/payments", label: "Payments", icon: CreditCard },
      ],
    },
    { title: "You", items: [{ href: "/dashboard/admin/profile", label: "Profile", icon: UserRound }] },
  ],
};

/** The menu item for a page: the longest address that fits. */
export function activeItem(role: Role, path: string) {
  return menus[role]
    .flatMap(({ items }) => items)
    .filter(({ href }) => path === href || path.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0];
}

/** What waits for a decision or a repair, by page. The number is next to the page in the menu. */
export function waitingFor(role: Role, stats: unknown): Record<string, number> {
  if (!stats) return {};
  if (role === "admin") {
    const { pendingProducts, pendingSellers, pendingBadges = 0 } = stats as AdminStats;
    return { "/dashboard/admin/products": pendingProducts, "/dashboard/admin/sellers": pendingSellers, "/dashboard/admin/verifications": pendingBadges };
  }
  if (role === "seller") return { "/dashboard/seller/products": (stats as SellerStats).products.rejected };
  return {};
}
