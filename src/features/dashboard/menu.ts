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

export interface MenuItem {
  href: string;
  label: string;
  icon: LucideIcon;
}
interface MenuGroup {
  title?: string;
  items: MenuItem[];
}

const shopping: MenuItem[] = [
  { href: "/dashboard/buyer/purchases", label: "My purchases", icon: ReceiptText },
  { href: "/dashboard/buyer/downloads", label: "Downloads", icon: ArrowDownToLine },
  { href: "/dashboard/buyer/wishlist", label: "Wishlist", icon: Heart },
  { href: "/dashboard/buyer/reviews", label: "My reviews", icon: MessageSquareText },
];

/** One menu per role. Sellers can also shop, so they get the shopping pages too. */
export const menus: Record<Role, MenuGroup[]> = {
  buyer: [
    {
      items: [
        { href: "/dashboard/buyer", label: "Overview", icon: LayoutDashboard },
        ...shopping,
        { href: "/dashboard/buyer/profile", label: "Profile", icon: UserRound },
      ],
    },
  ],
  seller: [
    {
      title: "Store",
      items: [
        { href: "/dashboard/seller", label: "Overview", icon: LayoutDashboard },
        { href: "/dashboard/seller/products/add", label: "Add product", icon: PackagePlus },
        { href: "/dashboard/seller/products", label: "My products", icon: Package },
        { href: "/dashboard/seller/sales", label: "Sales", icon: ChartColumn },
        { href: "/dashboard/seller/earnings", label: "Earnings", icon: Wallet },
        { href: "/dashboard/seller/reviews", label: "Reviews", icon: MessageSquareText },
        { href: "/dashboard/seller/profile", label: "Profile", icon: UserRound },
      ],
    },
    { title: "Shopping", items: shopping },
  ],
  admin: [
    {
      items: [
        { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
        { href: "/dashboard/admin/users", label: "Users", icon: UsersRound },
        { href: "/dashboard/admin/sellers", label: "Seller applications", icon: Store },
        { href: "/dashboard/admin/verifications", label: "Verification", icon: BadgeCheck },
        { href: "/dashboard/admin/products", label: "Products", icon: Package },
        { href: "/dashboard/admin/orders", label: "Orders", icon: ReceiptText },
        { href: "/dashboard/admin/payments", label: "Payments", icon: CreditCard },
        { href: "/dashboard/admin/reviews", label: "Reviews", icon: MessageSquareText },
        { href: "/dashboard/admin/categories", label: "Categories", icon: Shapes },
        { href: "/dashboard/admin/coupons", label: "Coupons", icon: TicketPercent },
        { href: "/dashboard/admin/profile", label: "Profile", icon: UserRound },
      ],
    },
  ],
};

/** The menu item for a page: the longest address that fits. */
export function activeItem(role: Role, path: string) {
  return menus[role]
    .flatMap(({ items }) => items)
    .filter(({ href }) => path === href || path.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0];
}
