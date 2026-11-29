import Image from "next/image";
import {
  BarChart3,
  BedDouble,
  CalendarCheck2,
  CreditCard,
  MonitorSmartphone,
  Users,
} from "lucide-react";
import { ArrowRightIcon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/Container";
import type { FeatureCard } from "@/lib/content";

const iconMap = {
  room: BedDouble,
  booking: CalendarCheck2,
  payments: CreditCard,
  guests: Users,
  analytics: BarChart3,
  website: MonitorSmartphone,
} as const;

export type FeaturesProps = {
  content: {
    badge: string;
    title: string;
    description: string;
    cta: { label: string; href: string };
    items: readonly FeatureCard[];
  };
};

/** "Everything You Need" features section (100vh, cream, 6 cards). */
export function Features({ content }: FeaturesProps) {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative isolate flex items-center overflow-hidden bg-cream py-16 lg:py-20"
    >
      <Image
        src="/images/features-bg.webp"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-16 bg-gradient-to-b from-cream to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-20 bg-gradient-to-t from-cream to-transparent"
      />

      <Container className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] xl:gap-12">
        <div className="max-w-[520px]">
          <Badge className="border-forest bg-forest px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-white shadow-sm">
            {content.badge}
          </Badge>
          <h2
            id="features-title"
            className="mt-4 text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-forest sm:text-[36px] lg:text-[42px]"
          >
            {content.title}
          </h2>
          <p className="mt-5 max-w-[470px] text-[16px] leading-7 text-zinc-700 lg:text-[17px]">
            {content.description}
          </p>
          <ButtonLink
            href={content.cta.href}
            variant="forest"
            size="nav"
            className="mt-8"
          >
            {content.cta.label}
            <ArrowRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>

        <ul className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {content.items.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <li
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-[#e6dfcd] bg-gradient-to-b from-white via-white to-[#faf6ea] p-4 shadow-[0_4px_16px_-8px_rgba(18,45,29,0.16)] transition-all duration-200 hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_20px_38px_-18px_rgba(18,45,29,0.4)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-lime/25 blur-2xl transition-colors duration-300 group-hover:bg-forest/15"
                />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-lime shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_6px_12px_-8px_rgba(1,45,36,0.6)] transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="relative mt-3.5 text-[16px] font-bold leading-snug tracking-[-0.01em] text-forest">
                  {item.title}
                </h3>
                <p className="relative mt-1.5 text-[13px] leading-[1.55] text-zinc-600">
                  {item.description}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-forest transition-transform duration-300 group-hover:scale-x-100"
                />
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
