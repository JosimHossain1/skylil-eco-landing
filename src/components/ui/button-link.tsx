import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import {
  buttonVariants,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ButtonLinkProps = Omit<
  ComponentProps<typeof Link>,
  "className"
> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

/**
 * A next/link styled with shadcn's `buttonVariants`. Keeps CTAs as real
 * anchors (navigation semantics) while sharing the shadcn button styling.
 */
export function ButtonLink({
  href,
  variant = "brand",
  size = "cta",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </Link>
  );
}
