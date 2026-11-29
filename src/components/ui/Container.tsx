import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ContainerProps = HTMLAttributes<HTMLDivElement>;

/**
 * Centers content with the page's horizontal rhythm (120px side gutters at
 * 1920px, matching the design) and keeps every section aligned.
 */
export function Container({ className, children, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-16 xl:px-[120px]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
