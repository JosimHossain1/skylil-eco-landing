import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
};

/** Small eyebrow / status pill in the brand palette. */
export function Badge({ className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-forest/15 " +
          "bg-forest/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide " +
          "text-forest",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
