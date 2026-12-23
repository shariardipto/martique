"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** On or off. The lamp in the knob is lit when it's on. */
export function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex h-8 w-14 shrink-0 items-center rounded-full border-[2.5px] border-outline bg-[#d9cfbe] px-0.5 transition-colors disabled:opacity-60 data-[state=checked]:bg-[#cbdc5d]",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="size-5.5 rounded-full border-[2.5px] border-outline bg-[#fffaf0] transition-transform duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] data-[state=checked]:translate-x-6 data-[state=checked]:bg-[#ffe9a8]" />
    </SwitchPrimitive.Root>
  );
}
