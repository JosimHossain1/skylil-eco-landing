import { Clock, Globe, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { ContactForm } from "@/components/sections/ContactForm";
import type { ContactDetail } from "@/lib/content";

const iconMap = {
  pin: MapPin,
  mail: Mail,
  globe: Globe,
  clock: Clock,
} as const;

export type ContactProps = {
  content: {
    badge: string;
    title: string;
    accent: string;
    description: string;
    formTitle: string;
    formDescription: string;
    details: readonly ContactDetail[];
  };
};

/** Landing-page contact block with quick details and the shared form. */
export function Contact({ content }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-[#f7f8ee] py-20 lg:py-24"
    >
      <SectionBackdrop className="object-[center_80%]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-lime/20 blur-[100px]"
      />

      <Container className="relative grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="max-w-[500px]">
          <Badge className="inline-flex items-center gap-2 border-forest bg-forest px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-white">
            {content.badge}
          </Badge>
          <h2
            id="contact-title"
            className="mt-4 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#08231b] sm:text-[38px] lg:text-[clamp(30px,2.7vw,50px)]"
          >
            {content.title}
            <span className="block text-[#2f6b1f]">{content.accent}</span>
          </h2>
          <p className="mt-4 max-w-[460px] text-[15px] leading-6 text-[#33453c] lg:text-[16px] lg:leading-7">
            {content.description}
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {content.details.map((detail) => {
              const Icon = iconMap[detail.icon];
              const body = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-lime">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-bold text-[#08231b]">
                      {detail.title}
                    </span>
                    {detail.lines.map((line) =>
                      detail.href ? (
                        <a
                          key={line}
                          href={detail.href}
                          className="mt-0.5 block break-words text-[13px] leading-5 text-zinc-600 transition-colors hover:text-[#2f6b1f]"
                        >
                          {line}
                        </a>
                      ) : (
                        <span
                          key={line}
                          className="mt-0.5 block text-[13px] leading-5 text-zinc-600"
                        >
                          {line}
                        </span>
                      ),
                    )}
                  </span>
                </>
              );

              return (
                <li
                  key={detail.title}
                  className="flex gap-3 rounded-2xl border border-[#e8e3d5] bg-white p-4 shadow-[0_6px_24px_-20px_rgba(18,45,29,0.35)]"
                >
                  {body}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-[28px] border border-[#e8e3d5] bg-white p-6 shadow-[0_20px_60px_-30px_rgba(18,45,29,0.35)] sm:p-8">
          <h3 className="text-[24px] font-bold text-[#08231b]">
            {content.formTitle}
          </h3>
          <p className="mt-2 text-[14px] leading-6 text-zinc-600">
            {content.formDescription}
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
