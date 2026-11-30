import { Headphones, Languages, MapPin, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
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

/** "Built for Bangladeshi Resorts & Hotels" section (light cards). */
export function Bangladesh({ content }: BangladeshProps) {
  return (
    <section
      id="bangladesh"
      aria-labelledby="bangladesh-title"
      className="relative isolate overflow-hidden bg-[#f7f8ee] py-20 lg:py-24"
    >
      <SectionBackdrop className="object-[center_50%]" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="max-w-[480px]">
          <Badge className="inline-flex items-center gap-2 border-forest bg-forest px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-white">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#006a4e] ring-1 ring-white/30">
              <span className="h-2 w-2 rounded-full bg-[#f42a41]" />
            </span>
            {content.badge}
          </Badge>
          <h2
            id="bangladesh-title"
            className="mt-4 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#08231b] sm:text-[38px] lg:text-[clamp(30px,2.7vw,50px)]"
          >
            {content.title}
            <span className="block text-[#2f6b1f]">{content.accent}</span>
          </h2>
          <p className="mt-4 max-w-[430px] text-[15px] leading-6 text-[#33453c] lg:text-[16px] lg:leading-7">
            {content.description}
          </p>
          <p
            className="mt-3 text-[15px] font-semibold text-[#2f6b1f]"
            style={{ fontFamily: "var(--font-bengali), sans-serif" }}
          >
            বাংলাদেশের রিসোর্ট ও হোটেলের জন্য তৈরি
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {content.features.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <li
                key={feature.title}
                className="group rounded-2xl border border-[#e8e3d5] bg-white p-6 shadow-[0_6px_24px_-16px_rgba(18,45,29,0.35)] transition-all duration-200 hover:-translate-y-1 hover:border-[#c9dfa7] hover:shadow-[0_18px_40px_-22px_rgba(18,45,29,0.35)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-lime transition-colors group-hover:bg-[#0a4a37]">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 text-[17px] font-bold leading-snug text-[#08231b]">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-5 text-zinc-600">
                  {feature.description}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
