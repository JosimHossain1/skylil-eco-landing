import Image from "next/image";
import { BedDouble, CalendarDays, CreditCard } from "lucide-react";
import { PalmLeaves, SoftHills } from "@/components/section-decor";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import type { BookingFeature } from "@/lib/content";

const iconMap = {
  calendar: CalendarDays,
  bed: BedDouble,
  card: CreditCard,
} as const;

export type EasyBookingProps = {
  content: {
    badge: string;
    title: string;
    accent: string;
    description: string;
    features: readonly BookingFeature[];
  };
};

/** "Easy Booking & Secure Online Payments" section. */
export function EasyBooking({ content }: EasyBookingProps) {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="relative isolate overflow-hidden bg-[#faf8ef] lg:aspect-[1536/367] lg:min-h-[380px]"
    >
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[55%]">
        <Image
          src="/images/booking-visual.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover object-left"
        />
        <div className="absolute inset-0 bg-[#faf8ef]/80 lg:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-[10%] bg-gradient-to-r from-[#faf8ef] to-transparent lg:block" />
      </div>

      <SoftHills className="bottom-0 left-0 -z-10 h-[45%] w-[55%] opacity-80" />
      <PalmLeaves className="-left-8 -top-10 -z-10 h-64 w-64 rotate-[8deg] text-[#3f6b2f] opacity-60" />

      <Container className="relative flex min-h-[440px] items-center py-14 lg:h-full lg:min-h-0 lg:py-0">
        <div className="max-w-[560px] lg:max-w-[min(680px,35.5vw)]">
          <Badge className="border-transparent bg-[#d5eaaa] px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-[#212f1b]">
            {content.badge}
          </Badge>
          <h2
            id="booking-title"
            className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#08231b] sm:text-[38px] lg:text-[clamp(28px,2.7vw,52px)]"
          >
            {content.title}
            <span className="block text-[#2f6b1f]">{content.accent}</span>
          </h2>
          <p className="mt-4 max-w-[480px] text-[15px] leading-6 text-[#33453c] lg:text-[16.5px] lg:leading-7">
            {content.description}
          </p>
          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-4">
            {content.features.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <li key={feature.label} className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf3c9] text-[#1f5a12]">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span className="whitespace-pre-line text-[15px] font-semibold leading-[1.2] text-[#08231b]">
                    {feature.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
