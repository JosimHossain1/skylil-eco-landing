/** A single navigation link. */
export type NavLink = {
  label: string;
  href: string;
};

/**
 * Site-wide configuration. Keeping content in one typed place makes the
 * reusable components below configurable without editing markup.
 *
 * NOTE: placeholder copy — replace `name`, `description`, and `nav` with your
 * real brand and destinations. `nav` links to routes that still need pages.
 */
export const siteConfig = {
  name: "Skylil Eco",
  description:
    "Sustainable products and eco-friendly living — placeholder copy, replace with your own.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  cta: { label: "Get started", href: "/contact" } satisfies NavLink,
} as const;
