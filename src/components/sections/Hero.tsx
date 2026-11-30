import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRightIcon, BedIcon, PlayIcon } from "@/components/icons";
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
  titleAccent?: string;
  subtitle?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  features?: HeroFeature[];
  /** Product dashboard preview rendered under the copy. */
  preview?: ReactNode;
  backgroundImage?: string;
  className?: string;
};

function ActionIcon({ icon }: { icon?: HeroAction["icon"] }) {
  if (icon === "arrow") return <ArrowRightIcon className="h-5 w-5" />;
  if (icon === "play") return <PlayIcon className="h-5 w-5" />;
  return null;
}

/**
 * Product-first hero: centered value proposition with a dashboard preview
 * underneath, so the software (not just the resort) is the first thing seen.
 */
export function Hero({
  badge,
  title,
  titleAccent,
  subtitle,
  primaryAction,
  secondaryAction,
  features,
  preview,
  backgroundImage,
  className,
}: HeroProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className={cn("relative isolate overflow-hidden bg-[#042f25] text-white", className)}
    >
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="-z-20 object-cover opacity-20"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#042f25]/85 via-[#042f25]/95 to-[#042f25]"
      />

      <Container className="relative py-16 lg:py-20">
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[13px] font-medium text-white backdrop-blur-sm">
              <BedIcon className="h-4 w-4 text-lime" />
              {badge}
            </span>
          )}

          <h1
            id="hero-title"
            className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[clamp(34px,3.1vw,58px)]"
          >
            {title}
            {titleAccent && (
              <span className="block text-lime">{titleAccent}</span>
            )}
          </h1>

          {subtitle && (
            <p className="mt-4 max-w-[640px] text-[15px] leading-7 text-white/75 lg:text-[17px]">
              {subtitle}
            </p>
          )}

          {(primaryAction || secondaryAction) && (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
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
              {secondaryAction && (
                <ButtonLink
                  href={secondaryAction.href}
                  variant={secondaryAction.variant ?? "brandOutline"}
                  size="cta"
                >
                  <ActionIcon icon={secondaryAction.icon ?? "play"} />
                  {secondaryAction.label}
                </ButtonLink>
              )}
            </div>
          )}
        </div>

        {preview && (
          <div className="mx-auto mt-12 w-full max-w-[980px]">{preview}</div>
        )}

        {features && features.length > 0 && (
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-y-3">
            {features.map((feature, index) => (
              <li
                key={feature.label}
                className={cn(
                  "flex items-center gap-2.5",
                  index > 0
                    ? "border-l border-white/20 px-5"
                    : "pr-5",
                )}
              >
                <span className="shrink-0 text-lime">{feature.icon}</span>
                <span className="whitespace-pre-line text-[14px] font-medium leading-[1.25] text-white/90">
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
