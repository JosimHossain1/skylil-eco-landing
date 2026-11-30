"use client";

import { Accordion } from "@base-ui/react/accordion";
import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/Container";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import type { FaqItem } from "@/lib/content";

export type FaqProps = {
  content: {
    badge: string;
    title: string;
    accent: string;
    description: string;
    helpTitle: string;
    helpDescription: string;
    helpAction: { label: string; href: string };
    items: readonly FaqItem[];
  };
};

/** Frequently asked questions with an accessible, animated accordion. */
export function Faq({ content }: FaqProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate overflow-hidden bg-[#f7f8ee] py-20 lg:py-24"
    >
      <SectionBackdrop className="object-[center_60%] scale-x-[-1]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 -z-10 h-80 w-80 rounded-full bg-lime/20 blur-[110px]"
      />

      <Container className="relative grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="max-w-[460px]">
          <Badge className="inline-flex items-center gap-2 border-forest bg-forest px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-white">
            {content.badge}
          </Badge>
          <h2
            id="faq-title"
            className="mt-4 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#08231b] sm:text-[38px] lg:text-[clamp(30px,2.7vw,50px)]"
          >
            {content.title}
            <span className="block text-[#2f6b1f]">{content.accent}</span>
          </h2>
          <p className="mt-4 max-w-[430px] text-[15px] leading-6 text-[#33453c] lg:text-[16px] lg:leading-7">
            {content.description}
          </p>

          <div className="mt-8 rounded-2xl bg-forest p-6 text-white shadow-[0_20px_50px_-30px_rgba(1,45,36,0.8)]">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lime text-forest">
              <MessageCircleQuestion className="h-5 w-5" strokeWidth={2} />
            </span>
            <h3 className="mt-4 text-[18px] font-bold">{content.helpTitle}</h3>
            <p className="mt-1.5 text-[13.5px] leading-5 text-white/70">
              {content.helpDescription}
            </p>
            <ButtonLink
              href={content.helpAction.href}
              variant="brand"
              size="nav"
              className="mt-5"
            >
              {content.helpAction.label}
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>

        <Accordion.Root className="space-y-3">
          {content.items.map((item) => (
            <Accordion.Item
              key={item.question}
              className="overflow-hidden rounded-2xl border border-[#e8e3d5] bg-white shadow-[0_8px_28px_-24px_rgba(18,45,29,0.35)] transition-colors duration-200 data-open:border-[#c9dfa7]"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15.5px] font-semibold text-[#08231b] transition-colors hover:text-[#2f6b1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime">
                  {item.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eef5e0] text-[#2f6b1f] transition-all duration-200 group-data-[panel-open]:rotate-45 group-data-[panel-open]:bg-lime group-data-[panel-open]:text-forest">
                    <Plus className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden text-[14px] leading-6 text-[#4a5c53] transition-[height] duration-300 ease-out data-ending-style:h-0 data-starting-style:h-0">
                <p className="px-5 pb-5 pr-14">{item.answer}</p>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </Container>
    </section>
  );
}
