import { ArrowRightIcon } from "@/components/icons";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks } from "@/components/layout/NavLinks";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export type NavbarProps = {
  className?: string;
};

/**
 * Site header matching the design: forest-green bar, leaf lockup, tagline,
 * primary navigation, and the two header CTAs. Server component; only the
 * mobile toggle ships client-side JS.
 */
export function Navbar({ className }: NavbarProps) {
  return (
    <header
      className={cn("sticky top-0 z-50 w-full bg-forest", className)}
    >
      <Container className="relative flex h-[86px] items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-5">
          <Logo />
          <span
            aria-hidden="true"
            className="hidden h-9 w-px shrink-0 bg-white/20 lg:block"
          />
          <p className="hidden truncate text-[17px] text-white/75 xl:block">
            {siteConfig.tagline}
          </p>
        </div>

        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label="Primary">
            <NavLinks links={siteConfig.nav} />
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink
              href={siteConfig.requestDemo.href}
              variant="outlineLight"
              className="h-[50px] px-6 text-[16px]"
            >
              {siteConfig.requestDemo.label}
            </ButtonLink>
            <ButtonLink
              href={siteConfig.getStarted.href}
              variant="primary"
              className="h-[50px] px-6 text-[16px]"
            >
              {siteConfig.getStarted.label}
              <ArrowRightIcon className="h-5 w-5" />
            </ButtonLink>
          </div>
        </div>

        <MobileMenu links={siteConfig.nav} cta={siteConfig.getStarted} />
      </Container>
    </header>
  );
}
