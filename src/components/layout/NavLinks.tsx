import Link from "next/link";
import { ChevronDownIcon } from "@/components/icons";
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
  /** Light = white text for the forest header. */
  theme?: "light" | "dark";
};

/**
 * Renders a list of navigation links. Reused by the desktop navbar and mobile
 * menu to keep link rendering DRY. Uses next/link for client routing.
 */
export function NavLinks({
  links,
  className,
  linkClassName,
  onNavigate,
  orientation = "horizontal",
  theme = "light",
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
              "inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-[17px] font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
              theme === "light"
                ? "text-white/95 hover:text-lime"
                : "text-zinc-700 hover:text-forest",
              orientation === "vertical" && "w-full",
              linkClassName,
            )}
          >
            {link.label}
            {link.hasDropdown && (
              <ChevronDownIcon className="h-4 w-4 opacity-90" />
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
