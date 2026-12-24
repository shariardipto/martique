"use client";

import type { ReactNode } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const ANY = "any";

interface PickProps {
  label: string;
  value: string | undefined;
  options: { value: string; label: string }[];
  any?: string;
  icon?: ReactNode;
  className?: string;
  onChange: (value: string | undefined) => void;
}

/** A round menu to choose one of a few things. */
export function Pick({ label, value, options, any, icon, className, onChange }: PickProps) {
  return (
    <Select value={value ?? ANY} onValueChange={(next) => onChange(next === ANY ? undefined : next)}>
      <SelectTrigger aria-label={label} className={cn("gap-2 rounded-full border-[2.5px] pr-4 pl-4.5 font-medium *:data-[slot=select-value]:mr-auto data-[size=default]:h-12 max-[24.2rem]:pr-3 max-[24.2rem]:pl-4 max-[24.2rem]:text-sm", className)}>
        {icon}
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="end" className="rounded-xl border-[2.5px] border-outline p-1 shadow-[-4px_4px_0_var(--outline)] ring-0">
        {[...(any ? [{ value: ANY, label: any }] : []), ...options].map((option) => (
          <SelectItem key={option.value} value={option.value} className="py-2 pl-3 text-base">
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
