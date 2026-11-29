import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { PalmLeaves } from "@/components/section-decor";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

const SOCIALS = [
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "YouTube", href: "#", Icon: YoutubeIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedinIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
] as const;

/** Site footer: brand, navigation columns, newsletter, and legal bar. */
export function SiteFooter() {
  const { footer } = siteConfig;

  return (
    <footer className="relative overflow-hidden bg-[#032820] text-white">
      <PalmLeaves className="-bottom-10 -left-16 h-80 w-80 -rotate-12 text-white/[0.035]" />
      <PalmLeaves className="-bottom-10 -right-16 h-80 w-80 rotate-[160deg] text-white/[0.035]" />

      <Container className="relative py-10 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr_1.25fr] lg:gap-0 lg:divide-x lg:divide-white/10">
          <div className="lg:pr-8">
            <Logo wordmarkClassName="text-[28px]" />
            <p className="mt-2 text-[14px] text-white/85">
              Resort &amp; Hotel Management System
            </p>
            <p className="mt-3 max-w-[300px] text-[13px] leading-5 text-white/65">
              {footer.description}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white/80 transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </Link>
              ))}
            </div>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title} className="lg:px-6">
              <h3 className="text-[16px] font-bold text-white">
                {column.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-white/70 transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:pl-6">
            <h3 className="text-[16px] font-bold text-white">Stay Updated</h3>
            <p className="mt-2 max-w-[320px] text-[13px] leading-5 text-white/65">
              Get product updates, tips and resort business insights.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-3 border-t border-white/10 pt-5 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <p className="flex items-center gap-2">
            {footer.madeIn}
            <span aria-hidden="true">🇧🇩</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
