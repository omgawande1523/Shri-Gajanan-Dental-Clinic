"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-gradient-to-r from-[#D4AF37] to-[#c9a227] text-[#0a1628] hover:shadow-[0_8px_32px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 active:translate-y-0",
        navy: "bg-[#0a1628] text-white border border-[#D4AF37]/20 hover:bg-[#162944] hover:border-[#D4AF37]/50 hover:-translate-y-0.5",
        outline: "border border-[#D4AF37] text-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/10 hover:-translate-y-0.5",
        ghost: "text-[#0a1628] dark:text-white hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]",
        white: "bg-white text-[#0a1628] hover:bg-[#f8f9fa] hover:shadow-lg hover:-translate-y-0.5",
        danger: "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        sm: "h-9 px-5 text-xs",
        default: "h-11 px-7 text-sm",
        lg: "h-13 px-9 text-base",
        xl: "h-15 px-12 text-lg",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
