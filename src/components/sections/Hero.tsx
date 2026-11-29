import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink, type ButtonVariant } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export type HeroAction = {
  label: string;
  href: string;
  variant?: ButtonVariant;
};

export type HeroProps = {
  /** Small eyebrow label above the heading. */
  eyebrow?: string;
  /** Main heading (required). Rendered as the section's <h1>. */
  title: string;
  /** Supporting copy under the heading. */
  subtitle?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  /**
   * Custom media for the right column (e.g. <Image/>). If omitted, a
   * non-image placeholder is rendered — no image is generated for you.
   */
  media?: ReactNode;
  /** Extra content rendered below the actions. */
  children?: ReactNode;
  className?: string;
};

function HeroMediaPlaceholder() {
  // No generated image: a clearly-marked slot for your own asset later.
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-sm font-medium text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-500"
    >
      Image placeholder
    </div>
  );
}

/**
 * Hero section. Server component composed of reusable primitives
 * (Container, Badge, ButtonLink). Accessible: single <h1>, labelled region,
 * real links, no injected images.
 */
export function Hero({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  media,
  children,
  className,
}: HeroProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className={cn("bg-white dark:bg-zinc-950", className)}
    >
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <div className="flex flex-col items-start gap-6">
          {eyebrow && <Badge>{eyebrow}</Badge>}

          <h1
            id="hero-title"
            className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-50"
          >
            {title}
          </h1>

          {subtitle && (
            <p className="max-w-prose text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              {subtitle}
            </p>
          )}

          {(primaryAction || secondaryAction) && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {primaryAction && (
                <ButtonLink
                  href={primaryAction.href}
                  variant={primaryAction.variant ?? "primary"}
                  size="lg"
                >
                  {primaryAction.label}
                </ButtonLink>
              )}
              {secondaryAction && (
                <ButtonLink
                  href={secondaryAction.href}
                  variant={secondaryAction.variant ?? "outline"}
                  size="lg"
                >
                  {secondaryAction.label}
                </ButtonLink>
              )}
            </div>
          )}

          {children}
        </div>

        <div className="w-full">{media ?? <HeroMediaPlaceholder />}</div>
      </Container>
    </section>
  );
}
