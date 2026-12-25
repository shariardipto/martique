import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Cartoon pills: a thick outline and a solid shadow that disappears when pressed. */
const edge =
  "border-[2.5px] border-outline shadow-[-4px_4px_0_var(--outline)] hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[-6px_6px_0_var(--outline)] active:-translate-x-1 active:translate-y-1 active:shadow-[0_0_0_var(--outline)]";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[transform,box-shadow,background-color] duration-150 select-none disabled:pointer-events-none disabled:opacity-55 aria-invalid:border-danger [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  {
    variants: {
      variant: {
        default: `bg-pop text-char ${edge}`,
        outline: `bg-[#fffaf0] text-char ${edge}`,
        ghost: "text-ink hover:bg-ink/8",
        secondary: "bg-soft text-ink hover:bg-line",
        destructive: `bg-danger text-white ${edge}`,
        /** Asks before it takes something away: there, but quieter than the others. */
        away: "border-[2.5px] border-danger/30 text-danger hover:border-danger/70 hover:bg-danger/10",
        link: "text-brand brush-hover",
      },
      size: {
        default: "h-11 px-5 text-[0.95rem]",
        xs: "h-7 px-2.5 text-xs",
        sm: "h-9 px-3.5 text-sm",
        lg: "h-13 px-7 text-base",
        icon: "size-11",
        "icon-xs": "size-7",
        "icon-sm": "size-9",
        "icon-lg": "size-13",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot.Root : "button";
  return <Component data-slot="button" data-size={size} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
