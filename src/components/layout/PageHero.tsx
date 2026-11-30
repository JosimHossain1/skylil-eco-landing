import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export type PageHeroProps = {
  badge: string;
  title: string;
  description: string;
  children?: ReactNode;
};

/** Shared inner-page hero. */
export function PageHero({ badge, title, description, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#042f25] py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lime/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#0a5f36]/50 blur-[100px]"
      />

      <Container className="relative">
        <Badge className="border-transparent bg-lime px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-forest">
          {badge}
        </Badge>
        <h1 className="mt-4 max-w-[900px] text-[38px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[48px] lg:text-[58px]">
          {title}
        </h1>
        <p className="mt-4 max-w-[640px] text-[16px] leading-7 text-white/70">
          {description}
        </p>
        {children}
      </Container>
    </section>
  );
}
