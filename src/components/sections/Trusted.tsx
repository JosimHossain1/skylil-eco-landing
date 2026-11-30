import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { cn } from "@/lib/utils";

export type TrustedItem = {
  name: string;
  subtitle: string;
  icon: ReactNode;
  href?: string;
};

export type TrustedProps = {
  /** Heading lines rendered beside the lime accent bar. */
  titleLines: readonly string[];
  items: TrustedItem[];
  className?: string;
};

function Partner({ item }: { item: TrustedItem }) {
  const content = (
    <>
      <span className="text-deep" aria-hidden="true">
        {item.icon}
      </span>
      <span className="mt-2 text-[22px] font-bold leading-none text-deep">
        {item.name}
      </span>
      <span className="mt-1.5 text-[16px] leading-none text-deep/85">
        {item.subtitle}
      </span>
    </>
  );

  return (
    <li className="flex flex-col items-center justify-center px-4 text-center">
      {item.href ? (
        <Link
          href={item.href}
          className="flex flex-col items-center rounded-md px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep"
        >
          {content}
        </Link>
      ) : (
        content
      )}
    </li>
  );
}

/**
 * "Trusted by" logo cloud on cream, matching the reference: lime accent bar,
 * three-line heading, and five partner lockups separated by hairlines.
 */
export function Trusted({ titleLines, items, className }: TrustedProps) {
  return (
    <section
      id="trusted"
      aria-labelledby="trusted-title"
      className={cn(
        "relative isolate overflow-hidden bg-[#f7f8ee]",
        className,
      )}
    >
      <SectionBackdrop className="object-[center_45%]" />
      <Container className="relative flex flex-col gap-8 py-8 lg:min-h-[179px] lg:flex-row lg:items-center lg:gap-10 lg:pt-0 lg:pb-[30px]">
        <div className="flex shrink-0 items-center gap-7 lg:pl-[17px]">
          <span
            aria-hidden="true"
            className="h-[68px] w-1 rounded-full bg-forest"
          />
          <h2
            id="trusted-title"
            className="text-[24px] font-bold leading-[1.12] text-[#0b1a10] lg:text-[26px]"
          >
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        {items.length > 0 && (
          <ul
            role="list"
            className="grid flex-1 grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-line"
          >
            {items.map((item) => (
              <Partner key={item.name} item={item} />
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
