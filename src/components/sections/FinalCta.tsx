import Image from "next/image";
import { BarChart3, CalendarDays, Headphones, TrendingUp } from "lucide-react";
import { ArrowRightIcon, PlayIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button-link";
import type { CtaFeature } from "@/lib/content";

const iconMap = {
  calendar: CalendarDays,
  headset: Headphones,
  growth: BarChart3,
} as const;

export type FinalCtaProps = {
  content: {
    badge: string;
    title: string;
    accent: string;
    description: string;
    primaryAction: { label: string; href: string };
    secondaryAction: { label: string; href: string };
    features: readonly CtaFeature[];
  };
};

/** Closing CTA banner with resort photo. */
export function FinalCta({ content }: FinalCtaProps) {
  return (
    <section
      id="demo"
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-[#042f25] text-white"
    >
      <div className="absolute inset-0 -z-10 lg:hidden">
        <Image
          src="/images/cta-visual.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-[#042f25]/85" />
      </div>

      <div className="grid lg:grid-cols-[45%_55%]">
        <div className="relative z-10 flex items-center px-5 py-14 sm:px-8 lg:py-10 lg:pl-16 lg:pr-5 xl:pl-[120px]">
          <div className="max-w-[640px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-[#0a5f36] px-3.5 py-1.5 text-[13px] font-semibold text-white">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime text-[#042f25]">
                <TrendingUp className="h-3 w-3" strokeWidth={2.4} />
              </span>
              {content.badge}
            </span>

            <h2
              id="cta-title"
              className="mt-4 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[clamp(26px,2.1vw,40px)]"
            >
              {content.title}
              <span className="block text-[#c3f96f]">{content.accent}</span>
            </h2>

            <p className="mt-4 max-w-[560px] text-[15px] leading-6 text-white/80 lg:text-[16px] lg:leading-7">
              {content.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={content.primaryAction.href}
                variant="brand"
                size="cta"
                className="bg-[#c3f96f] text-[#042f25] hover:bg-[#d4fb92]"
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.primaryAction.label}
                <ArrowRightIcon className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink
                href={content.secondaryAction.href}
                variant="brandOutline"
                size="cta"
              >
                <PlayIcon className="h-5 w-5" />
                {content.secondaryAction.label}
              </ButtonLink>
            </div>

            <ul className="mt-7 flex flex-wrap items-center gap-y-3">
              {content.features.map((feature, index) => {
                const Icon = iconMap[feature.icon];
                return (
                  <li
                    key={feature.label}
                    className={
                      index > 0
                        ? "flex items-center gap-2.5 border-l border-white/20 pr-6 pl-6"
                        : "flex items-center gap-2.5 pr-6"
                    }
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#c3f96f]" />
                    <span className="text-[15px] font-medium text-white">
                      {feature.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="relative hidden min-h-[360px] lg:block">
          <Image
            src="/images/cta-visual.webp"
            alt=""
            aria-hidden="true"
            fill
            sizes="60vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#042f25] to-transparent" />
        </div>
      </div>
    </section>
  );
}
