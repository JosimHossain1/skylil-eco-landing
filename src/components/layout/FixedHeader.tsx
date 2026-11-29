"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FixedHeaderProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Fixed site header that turns into a frosted "glass" bar once the page is
 * scrolled. Client component so the scroll state can drive the styles; the
 * header contents are passed in from the server component.
 */
export function FixedHeader({ children, className }: FixedHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-b border-white/10 bg-forest/70 shadow-lg shadow-black/10 backdrop-blur-xl supports-[backdrop-filter]:bg-forest/60"
          : "border-b-0 bg-forest",
        className,
      )}
    >
      {children}
    </header>
  );
}
