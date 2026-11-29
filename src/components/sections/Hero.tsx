import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowRightIcon,
  BedIcon,
  PlayIcon,
} from "@/components/icons";
import type { ButtonVariant } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export type HeroAction = {
  label: string;
  href: string;
  variant?: ButtonVariant;
  icon?: "arrow" | "play" | "none";
};

export type HeroFeature = {
  icon: ReactNode;
  /** May contain newlines to control the two-line wrap. */
  label: string;
};

export type HeroProps = {
  badge?: string;
  title: string;
  /** Accent line rendered in lime under the main title. */
  titleAccent?: string;
  subtitle?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  /** Custom secondary action (e.g. a dialog trigger) replacing secondaryAction. */
  secondarySlot?: ReactNode;
  features?: HeroFeature[];
  /** Full-bleed background image URL (e.g. "/images/hero.jpg"). */
  backgroundImage?: string;
  overlayClassName?: string;
  children?: ReactNode;
  className?: string;
};

const OVERLAY =
  "linear-gradient(90deg, #012d24 0%, #012d24 40%, rgba(1,45,36,0.92) 56%, rgba(1,45,36,0.4) 76%, rgba(1,45,36,0) 96%)";

function ActionIcon({ icon }: { icon?: HeroAction["icon"] }) {
  if (icon === "arrow") return <ArrowRightIcon className="h-5 w-5" />;
  if (icon === "play") return <PlayIcon className="h-5 w-5" />;
  return null;
}

/**
 * Hero section matching the reference design: full-bleed photo with a forest
 * gradient scrim, lime badge/headline accent, dual CTAs, and a three-item
 * feature row. Server component; decorative photo is hidden from AT.
 */
export function Hero({
  badge,
  title,
  titleAccent,
  subtitle,
  primaryAction,
  secondaryAction,
  secondarySlot,
  features,
  backgroundImage,
  overlayClassName,
  children,
  className,
}: HeroProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className={cn(
        "relative isolate overflow-hidden bg-forest text-white",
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
            className={cn("absolute inset-0 -z-10 bg-forest/90 lg:bg-transparent", overlayClassName)}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden lg:block"
            style={{ backgroundImage: OVERLAY }}
          />
        </>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-14 bg-gradient-to-b from-transparent to-cream"
      />

      <Container className="relative flex min-h-[600px] flex-col justify-center py-14 sm:min-h-[660px] lg:h-[calc(100svh-265px)] lg:min-h-[540px] lg:py-0">
        <div className="max-w-[920px] lg:pl-[10px]">
          {badge && (
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-[16px] font-medium text-white backdrop-blur-sm">
              <BedIcon className="h-5 w-5 shrink-0 text-lime" />
              {badge}
            </span>
          )}

          <h1
            id="hero-title"
            className="mt-6 text-[34px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[42px] lg:text-[52px]"
          >
            {title}
            {titleAccent && (
              <span className="block text-lime">{titleAccent}</span>
            )}
          </h1>

          {subtitle && (
            <p className="mt-5 max-w-[690px] text-[18px] leading-[1.55] text-white/90 lg:text-[21px]">
              {subtitle}
            </p>
          )}

          {(primaryAction || secondaryAction || secondarySlot) && (
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              {primaryAction && (
                <ButtonLink
                  href={primaryAction.href}
                  variant={primaryAction.variant ?? "brand"}
                  size="cta"
                >
                  {primaryAction.label}
                  <ActionIcon icon={primaryAction.icon ?? "arrow"} />
                </ButtonLink>
              )}
              {secondarySlot ??
                (secondaryAction && (
                  <ButtonLink
                    href={secondaryAction.href}
                    variant={secondaryAction.variant ?? "brandOutline"}
                    size="cta"
                  >
                    <ActionIcon icon={secondaryAction.icon ?? "play"} />
                    {secondaryAction.label}
                  </ButtonLink>
                ))}
            </div>
          )}

          {children}
        </div>

        {features && features.length > 0 && (
          <ul className="mt-9 flex flex-wrap items-center gap-y-4">
            {features.map((feature, index) => (
              <li
                key={feature.label}
                className={cn(
                  "flex items-center gap-3 pr-7",
                  index > 0 && "border-l border-white/25 pl-7",
                )}
              >
                <span className="shrink-0 text-lime">{feature.icon}</span>
                <span className="whitespace-pre-line text-[17px] font-medium leading-[1.25] text-white">
                  {feature.label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
