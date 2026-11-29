import { ArrowRightIcon } from "@/components/icons";
import { FixedHeader } from "@/components/layout/FixedHeader";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks } from "@/components/layout/NavLinks";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export type NavbarProps = {
  className?: string;
};

/**
 * Site header matching the design: forest-green bar, leaf lockup, primary
 * navigation, and the two header CTAs. The bar is fixed and turns glassy on
 * scroll; only the mobile toggle ships extra client JS.
 */
export function Navbar({ className }: NavbarProps) {
  return (
    <FixedHeader className={className}>
      <Container className="relative flex h-[86px] items-center justify-between gap-6">
        <Logo />

        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label="Primary">
            <NavLinks links={siteConfig.nav} />
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink
              href={siteConfig.requestDemo.href}
              variant="brandOutline"
              size="nav"
            >
              {siteConfig.requestDemo.label}
            </ButtonLink>
            <ButtonLink
              href={siteConfig.getStarted.href}
              variant="brand"
              size="nav"
            >
              {siteConfig.getStarted.label}
              <ArrowRightIcon className="h-5 w-5" />
            </ButtonLink>
          </div>
        </div>

        <MobileMenu links={siteConfig.nav} cta={siteConfig.getStarted} />
      </Container>
    </FixedHeader>
  );
}
