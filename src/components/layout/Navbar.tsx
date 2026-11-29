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
 * Site header. Server component: it renders static markup and composes the
 * small reusable pieces (Logo, NavLinks, ButtonLink, Container); only the
 * mobile toggle (MobileMenu) ships client-side JS.
 */
export function Navbar({ className }: NavbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur " +
          "dark:border-zinc-800 dark:bg-zinc-950/80",
        className,
      )}
    >
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <NavLinks links={siteConfig.nav} />
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href={siteConfig.cta.href} variant="primary" size="md">
            {siteConfig.cta.label}
          </ButtonLink>
        </div>

        {/* Mobile navigation */}
        <MobileMenu links={siteConfig.nav} cta={siteConfig.cta} />
      </Container>
    </header>
  );
}
