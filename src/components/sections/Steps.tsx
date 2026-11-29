import Image from "next/image";
import { Fragment } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  MonitorSmartphone,
  SlidersHorizontal,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import type { StepItem } from "@/lib/content";

const iconMap = {
  setup: SlidersHorizontal,
  publish: MonitorSmartphone,
  bookings: CalendarCheck2,
} as const;

export type StepsProps = {
  content: {
    badge: string;
    title: string;
    description: string;
    steps: readonly StepItem[];
  };
};

/** "How It Works" three-step section over a soft resort-photo backdrop. */
export function Steps({ content }: StepsProps) {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-title"
      className="relative isolate overflow-hidden bg-cream py-20 lg:py-24"
    >
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[60%]">
        <Image
          src="/images/hero.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/80 to-cream/25 lg:via-cream/55 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/40 to-transparent" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-16 bg-gradient-to-b from-cream to-transparent"
      />

      <Container className="relative">
        <div className="max-w-[860px]">
          <Badge className="border-forest bg-forest px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-white">
            {content.badge}
          </Badge>
          <h2
            id="steps-title"
            className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-forest sm:text-[44px] lg:text-[50px]"
          >
            {content.title}
          </h2>
          <p className="mt-4 max-w-[520px] text-[16px] leading-7 text-zinc-700 lg:text-[17px]">
            {content.description}
          </p>

          <ol className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-3">
            {content.steps.map((step, index) => {
              const Icon = iconMap[step.icon];
              return (
                <Fragment key={step.title}>
                  <li className="max-w-[240px] flex-1">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#dbfc94] text-forest">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <h3 className="mt-4 text-[17px] font-bold text-forest">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-5 text-zinc-700">
                      {step.description}
                    </p>
                  </li>
                  {index < content.steps.length - 1 && (
                    <li
                      aria-hidden="true"
                      className="hidden shrink-0 pt-3.5 sm:block"
                    >
                      <ArrowRight className="h-5 w-5 text-forest/70" />
                    </li>
                  )}
                </Fragment>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
