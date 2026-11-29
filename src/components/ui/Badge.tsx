import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
};

/** Small eyebrow / status pill. Reusable across sections. */
export function Badge({ className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 " +
          "bg-emerald-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide " +
          "text-emerald-700 dark:text-emerald-300",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
