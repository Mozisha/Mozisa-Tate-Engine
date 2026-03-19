import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "secondary" | "outline" | "success" | "warning" | "destructive";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
        {
          "bg-muted text-muted-foreground": variant === "default",
          "bg-primary text-white": variant === "primary",
          "bg-secondary text-white": variant === "secondary",
          "border border-border text-card-foreground": variant === "outline",
          "bg-emerald-600 text-white": variant === "success",
          "bg-amber-500 text-white": variant === "warning",
          "bg-red-600 text-white": variant === "destructive",
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge, type BadgeProps };
