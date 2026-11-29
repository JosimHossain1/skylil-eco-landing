import Link from "next/link";
import { LogoMark } from "@/components/icons";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export type LogoProps = {
  href?: string;
  name?: string;
  className?: string;
  wordmarkClassName?: string;
  /** Hide the wordmark and render only the icon. */
  iconOnly?: boolean;
};

/** Brand lockup: leaf mark + wordmark, tuned for the forest header. */
export function Logo({
  href = "/",
  name = siteConfig.name,
  className,
  wordmarkClassName,
  iconOnly = false,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label={name}
    >
      <LogoMark className="h-9 w-9 shrink-0" />
      {!iconOnly && (
        <span
          className={cn(
            "text-[30px] font-bold leading-none tracking-[-0.02em] text-white",
            wordmarkClassName,
          )}
        >
          {name}
        </span>
      )}
    </Link>
  );
}
