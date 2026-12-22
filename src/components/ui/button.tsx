import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Buttons have a real edge: they lift on hover and go down when pressed. */
const edge =
  "shadow-[0_3px_0_var(--edge)] hover:-translate-y-px hover:shadow-[0_4px_0_var(--edge)] active:translate-y-[3px] active:shadow-[0_0_0_var(--edge)]";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-[transform,box-shadow,background-color] duration-150 select-none disabled:pointer-events-none disabled:opacity-55 aria-invalid:border-danger [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  {
    variants: {
      variant: {
        default: `bg-brand text-white [--edge:var(--brand-deep)] ${edge}`,
        outline: `border border-ink/25 bg-surface text-ink [--edge:color-mix(in_oklch,var(--ink)_25%,transparent)] ${edge}`,
        ghost: "text-ink hover:bg-ink/8",
        secondary: "bg-soft text-ink hover:bg-line",
        destructive: `bg-danger text-white [--edge:oklch(0.4_0.16_27)] ${edge}`,
        link: "text-brand underline-offset-4 hover:underline",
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
  return <Component data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
