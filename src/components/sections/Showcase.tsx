import { CircleCheckBig } from "lucide-react";
import { ShowcaseDecor } from "@/components/decorations";
import { DashboardMockup } from "@/components/sections/DashboardMockup";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export type ShowcaseProps = {
  content: {
    badge: string;
    title: string;
    accent: string;
    description: string;
    checklist: readonly string[];
  };
};

/** Product showcase section (100vh, forest green, laptop dashboard). */
export function Showcase({ content }: ShowcaseProps) {
  return (
    <section
      id="product"
      aria-labelledby="showcase-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#012213] py-20 text-white lg:py-24"
    >
      <ShowcaseDecor />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_1.15fr]">
        <div className="max-w-[520px]">
          <Badge className="border-transparent bg-lime px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-forest">
            {content.badge}
          </Badge>
          <h2
            id="showcase-title"
            className="mt-5 text-[38px] font-bold leading-[1.06] tracking-[-0.02em] sm:text-[46px] lg:text-[54px]"
          >
            {content.title}
            <span className="block text-lime">{content.accent}</span>
          </h2>
          <p className="mt-5 max-w-[480px] text-[16px] leading-7 text-white/80 lg:text-[17px]">
            {content.description}
          </p>
          <ul className="mt-7 space-y-3">
            {content.checklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-[15px] text-white/90 lg:text-[16px]"
              >
                <CircleCheckBig
                  className="h-5 w-5 shrink-0 text-lime"
                  strokeWidth={2}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center lg:justify-end">
          <DashboardMockup />
        </div>
      </Container>
    </section>
  );
}
