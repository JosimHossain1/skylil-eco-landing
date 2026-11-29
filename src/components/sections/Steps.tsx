import Image from "next/image";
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
    accent: string;
    description: string;
    steps: readonly StepItem[];
  };
};

/** "How It Works" section over a dark resort backdrop with glass step cards. */
export function Steps({ content }: StepsProps) {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-title"
      className="relative isolate overflow-hidden bg-[#042f25] py-20 text-white lg:py-24"
    >
      <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[62%]">
        <Image
          src="/images/hero.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#042f25] via-[#042f25]/75 to-transparent" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-80 w-80 rounded-full bg-lime/10 blur-[100px]"
      />

      <Container className="relative">
        <div className="max-w-[700px]">
          <Badge className="border-transparent bg-lime px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-forest">
            {content.badge}
          </Badge>
          <h2
            id="steps-title"
            className="mt-4 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[clamp(30px,2.8vw,52px)]"
          >
            {content.title} <span className="text-lime">{content.accent}</span>
          </h2>
          <p className="mt-4 max-w-[560px] text-[15px] leading-6 text-white/70 lg:text-[16px] lg:leading-7">
            {content.description}
          </p>
        </div>

        <ol className="relative mt-12 grid gap-5 lg:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-[46px] hidden border-t border-dashed border-white/20 lg:block"
          />
          {content.steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <li
                key={step.title}
                className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-lime/30 hover:bg-white/10"
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-lime text-forest shadow-lg shadow-black/20">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-4 text-[44px] font-bold leading-none text-white/10"
                >
                  0{index + 1}
                </span>
                <h3 className="relative mt-4 text-[18px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="relative mt-1.5 text-[14px] leading-5 text-white/65">
                  {step.description}
                </p>
                {index < content.steps.length - 1 && (
                  <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-lime/60 lg:block" />
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
