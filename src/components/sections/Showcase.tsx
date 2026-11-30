import Image from "next/image";
import { CircleCheckBig } from "lucide-react";
import { ArrowRightIcon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/button-link";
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

/**
 * Product showcase section. Uses the supplied artwork (laptop dashboard) as a
 * full-bleed background and overlays the copy on the left, beside the laptop.
 */
export function Showcase({ content }: ShowcaseProps) {
  return (
    <section
      id="product"
      aria-labelledby="showcase-title"
      className="relative isolate overflow-hidden bg-[#012213] lg:aspect-[1920/819] lg:min-h-[600px]"
    >
      <Image
        src="/images/showcase-bg.webp"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#012213]/70 lg:bg-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#012213]/90 via-[#012213]/45 to-transparent lg:via-[#012213]/25"
      />

      <Container className="relative flex min-h-[560px] items-center py-20 lg:h-full lg:min-h-0 lg:py-0">
        <div className="max-w-[520px] lg:max-w-[min(520px,26vw)]">
          <Badge className="border-transparent bg-lime px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-forest">
            {content.badge}
          </Badge>
          <h2
            id="showcase-title"
            className="mt-5 text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-lime sm:text-[42px] lg:text-[clamp(28px,2.7vw,46px)]"
          >
            {content.title}
            <span className="block text-lime">{content.accent}</span>
          </h2>
          <p className="mt-4 max-w-[480px] text-[15px] leading-6 text-white/80 lg:text-[15.5px] lg:leading-7">
            {content.description}
          </p>
          <ul className="mt-6 space-y-2.5">
            {content.checklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-[14px] text-white/90 lg:text-[15px]"
              >
                <CircleCheckBig
                  className="h-5 w-5 shrink-0 text-lime"
                  strokeWidth={2}
                />
                {item}
              </li>
            ))}
          </ul>
          <ButtonLink
            href="#contact"
            variant="brand"
            size="nav"
            className="mt-6 bg-[#c3f96f] text-[#042f25] hover:bg-[#d4fb92]"
          >
            Get a live walkthrough
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
