import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export type LogoProps = {
  href?: string;
  name?: string;
  className?: string;
  /** Hide the wordmark and render only the icon. */
  iconOnly?: boolean;
};

/** Inline-SVG brand mark (no image asset). Decorative icon is aria-hidden. */
export function Logo({
  href = "/",
  name = siteConfig.name,
  className,
  iconOnly = false,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 font-semibold tracking-tight text-emerald-800 dark:text-emerald-200",
        className,
      )}
      aria-label={name}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        className="h-6 w-6 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* leaf */}
        <path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 13-9 0 9-4 13-9 13Z" />
        <path d="M11 20c0-4 1-7 4-9" />
      </svg>
      {!iconOnly && <span className="text-lg">{name}</span>}
    </Link>
  );
}
