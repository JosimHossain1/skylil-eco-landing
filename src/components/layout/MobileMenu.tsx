"use client";

import { useEffect, useState } from "react";
import { NavLinks } from "@/components/layout/NavLinks";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { NavLink } from "@/lib/site";

const MENU_ID = "mobile-menu";

export type MobileMenuProps = {
  links: readonly NavLink[];
  cta?: NavLink;
};

/**
 * Accessible mobile navigation toggle. Client component (uses state) while
 * reusing the server-safe NavLinks/ButtonLink/Container primitives.
 */
export function MobileMenu({ links, cta }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-zinc-700 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:text-zinc-200 dark:hover:bg-emerald-950"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {open ? (
            <path d="M18 6 6 18M6 6l12 12" />
          ) : (
            <path d="M3 6h18M3 12h18M3 18h18" />
          )}
        </svg>
      </button>

      {open && (
        <nav
          id={MENU_ID}
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-zinc-200 bg-white py-4 dark:border-zinc-800 dark:bg-zinc-950"
        >
          <Container className="flex flex-col gap-2">
            <NavLinks
              links={links}
              orientation="vertical"
              onNavigate={() => setOpen(false)}
            />
            {cta && (
              <ButtonLink
                href={cta.href}
                variant="primary"
                size="md"
                className="mt-2"
                onClick={() => setOpen(false)}
              >
                {cta.label}
              </ButtonLink>
            )}
          </Container>
        </nav>
      )}
    </div>
  );
}
