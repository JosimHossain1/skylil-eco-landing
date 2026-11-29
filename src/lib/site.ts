/** A single navigation link. */
export type NavLink = {
  label: string;
  href: string;
  /** Show a dropdown chevron (visual affordance). */
  hasDropdown?: boolean;
};

/**
 * Site-wide configuration. Keeps brand copy in one typed place so the
 * components stay reusable.
 */
export const siteConfig = {
  name: "Skylil Eco",
  tagline: "Resort & Hotel Management System",
  description:
    "A complete resort management and online booking solution built for Bangladeshi resorts, hotels, and vacation stays.",
  nav: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Resources", href: "#resources", hasDropdown: true },
  ] satisfies NavLink[],
  requestDemo: { label: "Request a Demo", href: "#demo" },
  getStarted: { label: "Get Started", href: "#get-started" },
} as const;
