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
    { label: "Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  requestDemo: { label: "Request a Demo", href: "/#contact" },
  getStarted: { label: "Get Started", href: "/#contact" },
  footer: {
    description:
      "A complete resort management and online booking solution for resorts, hotels and vacation stays in Bangladesh.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Features", href: "/#features" },
          { label: "Pricing", href: "/#pricing" },
          { label: "Demo", href: "/#contact" },
          { label: "Integrations", href: "#" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Contact Us", href: "/contact" },
          { label: "Support", href: "/contact" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Documentation", href: "#" },
          { label: "FAQs", href: "/#faq" },
          { label: "Blog", href: "#" },
          { label: "Terms of Service", href: "#" },
        ],
      },
    ],
    copyright: "© 2026 Skylil Eco. All rights reserved.",
  },
} as const;
