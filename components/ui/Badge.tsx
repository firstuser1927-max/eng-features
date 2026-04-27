"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "ai" | "success" | "warning" | "danger" | "default";

export interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ variant = "default", children, className }, ref) => {
    const variants = {
      ai: "bg-purple-100 text-purple-700",
      success: "bg-success/10 text-success",
      warning: "bg-warning/10 text-warning",
      danger: "bg-danger/10 text-danger",
      default: "bg-slate-100 text-slate-700",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
          variants[variant],
          className
        )}
      >
        {children}
      </div>
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
