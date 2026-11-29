import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/** A single partner / brand entry in the trusted logo cloud. */
export type TrustedItem = {
  /** Brand name. Used as fallback text and as alt text for the logo. */
  name: string;
  /** Path to a logo image (e.g. in /public). If omitted, name text is shown. */
  logoSrc?: string;
  /** Override alt text for the logo image. */
  logoAlt?: string;
  /** Optional link to the brand. */
  href?: string;
};

export type TrustedProps = {
  /** Section heading. */
  title?: string;
  /** Optional supporting line under the heading. */
  description?: string;
  /** Brands / partners to display. */
  items: TrustedItem[];
  className?: string;
};

function TrustedLogo({ item }: { item: TrustedItem }) {
  const content = item.logoSrc ? (
    <Image
      src={item.logoSrc}
      alt={item.logoAlt ?? item.name}
      width={160}
      height={48}
      className="h-8 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
    />
  ) : (
    // No generated image: fall back to the brand name as text.
    <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
      {item.name}
    </span>
  );

  return (
    <li className="flex items-center justify-center">
      {item.href ? (
        <Link
          href={item.href}
          className="rounded-md px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          target={item.href.startsWith("http") ? "_blank" : undefined}
          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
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
 * Reusable "trusted by" social-proof section: a heading + a responsive logo
 * cloud. Provide real `items`; no logos are generated and no brands are
 * invented. Renders nothing in the list if `items` is empty.
 */
export function Trusted({
  title = "Trusted by",
  description,
  items,
  className,
}: TrustedProps) {
  return (
    <section
      id="trusted"
      aria-labelledby="trusted-title"
      className={cn(
        "border-y border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40",
        className,
      )}
    >
      <Container className="py-12">
        <h2
          id="trusted-title"
          className="text-center text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
        >
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-2 max-w-prose text-center text-sm text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        )}
        {items.length > 0 && (
          <ul
            role="list"
            className="mt-8 grid grid-cols-2 items-center gap-8 sm:grid-cols-3 lg:grid-cols-5"
          >
            {items.map((item) => (
              <TrustedLogo key={`${item.name}:${item.logoSrc ?? ""}`} item={item} />
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
