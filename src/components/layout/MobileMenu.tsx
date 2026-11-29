"use client";

import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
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
 * Accessible mobile navigation toggle for the forest header. Client component
 * (uses state) that reuses the server-safe NavLinks/ButtonLink/Container
 * primitives.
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
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
      >
        {open ? (
          <CloseIcon className="h-6 w-6" />
        ) : (
          <MenuIcon className="h-6 w-6" />
        )}
      </button>

      {open && (
        <nav
          id={MENU_ID}
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-white/10 bg-forest py-4"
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
                className="mt-2 w-full"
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
