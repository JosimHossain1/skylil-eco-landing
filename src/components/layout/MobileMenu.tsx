"use client";

import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { NavLinks } from "@/components/layout/NavLinks";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/Container";
import type { NavLink } from "@/lib/site";

const MENU_ID = "mobile-menu";

export type MobileMenuProps = {
  links: readonly NavLink[];
  cta?: NavLink;
};

/**
 * Accessible mobile navigation toggle for the forest header. Uses the shadcn
 * Button for the toggle and reuses NavLinks/ButtonLink/Container.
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
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen((value) => !value)}
        className="size-10 text-white hover:bg-white/10 hover:text-white"
      >
        {open ? (
          <CloseIcon className="h-6 w-6" />
        ) : (
          <MenuIcon className="h-6 w-6" />
        )}
      </Button>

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
                variant="brand"
                size="cta"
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
