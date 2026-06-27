import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "navy" | "green" | "red" | "outline";
}

export function Badge({ className, variant = "gold", ...props }: BadgeProps) {
  const variants = {
    gold: "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20",
    navy: "bg-[#0a1628] text-white border border-[#1e3a5f]",
    green: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    red: "bg-red-500/10 text-red-400 border border-red-500/20",
    outline: "border border-current bg-transparent",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
