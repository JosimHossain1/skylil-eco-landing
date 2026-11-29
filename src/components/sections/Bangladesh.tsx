import Image from "next/image";
import { Headphones, Languages, MapPin, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import type { BangladeshFeature } from "@/lib/content";

const iconMap = {
  pin: MapPin,
  headset: Headphones,
  language: Languages,
  shield: ShieldCheck,
} as const;

export type BangladeshProps = {
  content: {
    badge: string;
    title: string;
    accent: string;
    description: string;
    features: readonly BangladeshFeature[];
  };
};

/** "Built for Bangladeshi Resorts & Hotels" section. */
export function Bangladesh({ content }: BangladeshProps) {
  return (
    <section
      id="bangladesh"
      aria-labelledby="bangladesh-title"
      className="relative isolate overflow-hidden bg-[#0b3627] text-white"
    >
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[32%] xl:block">
        <Image
          src="/images/bangladesh-visual.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="32vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#0b3627] to-transparent" />
      </div>

      <Container className="relative grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.85fr)] lg:gap-12 lg:py-16 xl:pr-[32%]">
        <div className="max-w-[520px]">
          <Badge className="border-transparent bg-[#bded88] px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-[#0b3627]">
            {content.badge}
          </Badge>
          <h2
            id="bangladesh-title"
            className="mt-4 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[clamp(30px,2.7vw,52px)]"
          >
            {content.title}
            <span className="block">{content.accent}</span>
          </h2>
          <p className="mt-4 max-w-[430px] text-[15px] leading-6 text-white/80 lg:text-[16px] lg:leading-7">
            {content.description}
          </p>
        </div>

        <ul className="grid gap-5 lg:border-l lg:border-white/15 lg:pl-9">
          {content.features.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <li key={feature.title} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d4f1a3] text-[#0b3627]">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-[15px] font-bold leading-snug text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] leading-5 text-white/75">
                    {feature.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
