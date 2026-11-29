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

      <Container className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] xl:gap-12">
        <div className="max-w-[520px]">
          <Badge className="border-[#a9d96b] bg-lime px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-forest shadow-sm">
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
                className="rounded-xl border border-[#e9e3d6] bg-[#fdfcf7] p-4 shadow-[0_1px_2px_rgba(20,40,20,0.04)]"
              >
                <Icon className="h-6 w-6 text-grove" strokeWidth={1.7} />
                <h3 className="mt-2.5 text-[17px] font-bold leading-snug text-forest">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-5 text-zinc-600">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
