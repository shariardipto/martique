"use client";

import { Check, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { changeRegion, useRegion, type Region } from "@/lib/region";

const regions: { id: Region; name: string; detail: string }[] = [
  { id: "BD", name: "Bangladesh", detail: "Taka (৳), pay with SSLCommerz" },
  { id: "INTL", name: "Everywhere else", detail: "US dollars ($), pay with Stripe" },
];

export function RegionSwitch() {
  const region = useRegion();
  const router = useRouter();
  const choose = (next: Region) => {
    changeRegion(next);
    // Price filters depend on the currency.
    router.refresh();
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <span className="sr-only">Change currency, now</span>
          <Globe />
          <span className="in-bdt">BDT</span>
          <span className="in-usd">USD</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel>Prices and payment</DropdownMenuLabel>
        {regions.map(({ id, name, detail }) => (
          <DropdownMenuItem key={id} onSelect={() => choose(id)} className="items-start gap-3 py-2.5">
            <Check className={region === id ? "mt-0.5 text-brand" : "invisible mt-0.5"} />
            <span>
              <span className="block font-semibold">{name}</span>
              <span className="text-sm text-dim">{detail}</span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
