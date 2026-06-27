import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            {label}
          </label>
        )}
        <textarea
          className={cn(
            "flex min-h-[100px] w-full rounded-xl border bg-white dark:bg-[#0d1f36] px-4 py-3 text-sm",
            "text-[#0a1628] dark:text-white placeholder:text-gray-400",
            "border-gray-200 dark:border-[#1e3a5f] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20",
            "transition-all duration-200 outline-none resize-none",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-red-400",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
