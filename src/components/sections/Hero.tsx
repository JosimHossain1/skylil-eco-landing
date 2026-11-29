import Image from "next/image";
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
   * Custom media for the right column (e.g. <Image/>). Used only when
   * `backgroundImage` is not set.
   */
  media?: ReactNode;
  /**
   * Full-bleed background image URL (e.g. "/images/hero.jpg"). Renders a dark
   * gradient overlay for text contrast and switches the hero to a single
   * readable column with light text.
   */
  backgroundImage?: string;
  /** Extra classes for the gradient overlay. */
  overlayClassName?: string;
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
 * (Container, Badge, ButtonLink). Supports an optional full-bleed background
 * image (optimized by next/image) with a contrast overlay, or a two-column
 * layout with custom media. Accessible: single <h1>, labelled region, real
 * links, decorative background image hidden from assistive tech.
 */
export function Hero({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  media,
  backgroundImage,
  overlayClassName,
  children,
  className,
}: HeroProps) {
  const hasBackground = Boolean(backgroundImage);
  const secondaryVariant =
    secondaryAction?.variant ?? (hasBackground ? "inverse" : "outline");

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className={cn(
        "relative isolate overflow-hidden",
        hasBackground ? "bg-zinc-950 text-white" : "bg-white dark:bg-zinc-950",
        className,
      )}
    >
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="-z-20 object-cover"
          />
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 -z-10 bg-gradient-to-r from-zinc-950/95 via-zinc-950/75 to-zinc-950/20",
              overlayClassName,
            )}
          />
        </>
      )}

      <Container
        className={cn(
          "grid items-center gap-10 py-16 sm:py-20 lg:py-28",
          hasBackground ? "min-h-[32rem] lg:min-h-[36rem]" : "lg:grid-cols-2",
        )}
      >
        <div
          className={cn(
            "flex flex-col items-start gap-6",
            hasBackground && "max-w-2xl",
          )}
        >
          {eyebrow && (
            <Badge
              className={
                hasBackground
                  ? "border-white/30 bg-white/10 text-white"
                  : undefined
              }
            >
              {eyebrow}
            </Badge>
          )}

          <h1
            id="hero-title"
            className={cn(
              "text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl",
              hasBackground
                ? "text-white"
                : "text-zinc-900 dark:text-zinc-50",
            )}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              className={cn(
                "max-w-prose text-lg leading-8",
                hasBackground
                  ? "text-zinc-100"
                  : "text-zinc-600 dark:text-zinc-400",
              )}
            >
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
                  variant={secondaryVariant}
                  size="lg"
                >
                  {secondaryAction.label}
                </ButtonLink>
              )}
            </div>
          )}

          {children}
        </div>

        {!hasBackground && (
          <div className="w-full">{media ?? <HeroMediaPlaceholder />}</div>
        )}
      </Container>
    </section>
  );
}
