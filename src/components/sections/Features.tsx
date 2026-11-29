import {
  BarChart3,
  BedDouble,
  CalendarCheck2,
  CreditCard,
  MonitorSmartphone,
  Users,
} from "lucide-react";
import { PalmLeaves, SoftHills } from "@/components/decorations";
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
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-cream py-20 lg:py-24"
    >
      <SoftHills className="bottom-0 left-0 h-[42%] w-[72%] opacity-80" />
      <PalmLeaves className="-left-8 -top-8 h-56 w-56 text-[#3f6b2f] opacity-25" />
      <PalmLeaves className="-right-10 -top-10 h-40 w-40 rotate-90 text-[#3f6b2f] opacity-15" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_1.1fr] xl:gap-16">
        <div className="max-w-[520px]">
          <Badge className="border-[#cfe6a4] bg-[#e8f7c9] px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-forest">
            {content.badge}
          </Badge>
          <h2
            id="features-title"
            className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-forest sm:text-[44px] lg:text-[50px]"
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

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {content.items.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <li
                key={item.title}
                className="rounded-2xl border border-[#e9e3d6] bg-[#fdfcf7] p-5 shadow-[0_1px_2px_rgba(20,40,20,0.04)]"
              >
                <Icon className="h-7 w-7 text-grove" strokeWidth={1.7} />
                <h3 className="mt-4 text-[18px] font-bold text-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-zinc-600">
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
