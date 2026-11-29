import Link from "next/link";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/lib/site";

export type NavLinksProps = {
  links: readonly NavLink[];
  /** Class applied to the <ul>. */
  className?: string;
  /** Class applied to each <a>. */
  linkClassName?: string;
  /** Called after a link is activated (e.g. to close a mobile menu). */
  onNavigate?: () => void;
  /** Layout orientation. */
  orientation?: "horizontal" | "vertical";
};

/**
 * Renders a list of navigation links. Reused by the desktop navbar and the
 * mobile menu to keep link rendering DRY. Uses next/link for client routing.
 */
export function NavLinks({
  links,
  className,
  linkClassName,
  onNavigate,
  orientation = "horizontal",
  ...props
}: NavLinksProps) {
  return (
    <ul
      role="list"
      className={cn(
        orientation === "horizontal"
          ? "flex items-center gap-1"
          : "flex flex-col gap-1",
        className,
      )}
      {...props}
    >
      {links.map((link) => (
        <li key={`${link.href}:${link.label}`}>
          <Link
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium text-zinc-700 transition-colors " +
                "hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none " +
                "focus-visible:ring-2 focus-visible:ring-emerald-600 dark:text-zinc-200 " +
                "dark:hover:bg-emerald-950 dark:hover:text-emerald-200",
              linkClassName,
            )}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
